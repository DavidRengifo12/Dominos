let audioContext;
        let dominoPieces = [];

        // Inicializar el juego
        function initGame() {
            createDominoPieces();
            setupEventListeners();
        }

        // Crear fichas de dominó
        function createDominoPieces() {
            const container = document.getElementById('dominoContainer')
            container.innerHTML = '';
            dominoPieces = [];

            for (let i = 0; i < 8; i++) {
                const piece = createDominoPiece(Math.floor(Math.random() * 7), Math.floor(Math.random() * 7));
                container.appendChild(piece);
                dominoPieces.push(piece);
            }
        }

        // Crear una ficha de dominó individual
        function createDominoPiece(top, bottom) {
            const piece = document.createElement('div');
            piece.className = 'domino-piece';
            
            const topHalf = document.createElement('div');
            topHalf.className = 'domino-half';
            topHalf.appendChild(createDots(top));
            
            const bottomHalf = document.createElement('div');
            bottomHalf.className = 'domino-half';
            bottomHalf.appendChild(createDots(bottom));
            
            piece.appendChild(topHalf);
            piece.appendChild(bottomHalf);
            
            return piece;
        }

        // Crear puntos en las fichas
        function createDots(number) {
            const dotsContainer = document.createElement('div');
            dotsContainer.className = 'dots';
            
            const dotPatterns = {
                0: [],
                1: [4],
                2: [0, 8],
                3: [0, 4, 8],
                4: [0, 2, 6, 8],
                5: [0, 2, 4, 6, 8],
                6: [0, 2, 3, 5, 6, 8]
            };
            
            for (let i = 0; i < 9; i++) {
                const dot = document.createElement('div');
                dot.className = 'dot';
                if (dotPatterns[number] && dotPatterns[number].includes(i)) {
                    dot.classList.add('active');
                }
                dotsContainer.appendChild(dot);
            }
            
            return dotsContainer;
        }

        // Configurar event listeners
        function setupEventListeners() {
            document.getElementById('activateBtn').addEventListener('click', activateDomino);
            document.getElementById('numberInput').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    activateDomino();
                }
            });
        }

        // Convertir decimal a binario con animación
        function decimalToBinary(decimal) {
            return parseInt(decimal).toString(2).padStart(4, '0');
        }

        // Mostrar proceso de conversión
        function showConversionProcess(decimal) {
            const steps = document.querySelectorAll('.step');
            const decimalSpan = document.getElementById('decimalNum');
            const binaryProcess = document.getElementById('binaryProcess');
            const binaryResult = document.getElementById('binaryResult');

            // Resetear steps
            steps.forEach(step => {
                step.classList.remove('show');
            });

            decimalSpan.textContent = decimal;
            
            // Mostrar paso 1
            setTimeout(() => {
                document.getElementById('step1').classList.add('show');
            }, 200);

            // Mostrar proceso de conversión
            setTimeout(() => {
                const binary = decimalToBinary(decimal);
                binaryProcess.textContent = `${decimal} ÷ 2 = ${binary}`;
                document.getElementById('step2').classList.add('show');
            }, 800);

            // Mostrar resultado final
            setTimeout(() => {
                const binary = decimalToBinary(decimal);
                binaryResult.textContent = binary;
                document.getElementById('step3').classList.add('show');
            }, 1400);
        }

        // Reproducir sonido según el código binario
        function playSound(binaryCode) {
            try {
                if (!audioContext) {
                    audioContext = new (window.AudioContext || window.webkitAudioContext)();
                }

                const frequencies = {
                    '0001': [261.63], // Do
                    '0010': [293.66], // Re
                    '0100': [329.63], // Mi
                    '1000': [349.23], // Fa
                    '1111': [261.63, 329.63, 392.00, 523.25] // Acorde
                };

                const freqs = frequencies[binaryCode] || [440];
                
                freqs.forEach((freq, index) => {
                    setTimeout(() => {
                        const oscillator = audioContext.createOscillator();
                        const gainNode = audioContext.createGain();
                        
                        oscillator.connect(gainNode);
                        gainNode.connect(audioContext.destination);
                        
                        oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
                        oscillator.type = 'sine';
                        
                        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
                        gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.01);
                        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
                        
                        oscillator.start(audioContext.currentTime);
                        oscillator.stop(audioContext.currentTime + 0.5);
                    }, index * 100);
                });
            } catch (error) {
                console.log('Audio no disponible');
            }
        }

        // Animar dominó según el código
        function animateDomino(binaryCode) {
            const animations = {
                '0001': () => moveDominoSlow(),
                '0010': () => moveDominoFast(),
                '0100': () => moveDominoWithPause(),
                '1000': () => moveDominoDouble(),
                '1111': () => moveDominoFireworks()
            };

            const animation = animations[binaryCode] || (() => moveDominoDefault());
            animation();
        }

        // Diferentes tipos de animaciones
        function moveDominoSlow() {
            dominoPieces.forEach((piece, index) => {
                setTimeout(() => {
                    piece.style.transition = 'all 2s ease';
                    piece.classList.add('moving');
                    setTimeout(() => {
                        piece.classList.remove('moving');
                        piece.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                    }, 2000);
                }, index * 500);
            });
        }

        function moveDominoFast() {
            dominoPieces.forEach((piece, index) => {
                setTimeout(() => {
                    piece.style.transition = 'all 0.3s ease';
                    piece.classList.add('moving');
                    setTimeout(() => {
                        piece.classList.remove('moving');
                        piece.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                    }, 300);
                }, index * 100);
            });
        }

        function moveDominoWithPause() {
            dominoPieces.forEach((piece, index) => {
                setTimeout(() => {
                    piece.classList.add('moving');
                    setTimeout(() => {
                        piece.classList.remove('moving');
                    }, 1000);
                }, index * 1000);
            });
        }

        function moveDominoDouble() {
            dominoPieces.forEach((piece, index) => {
                setTimeout(() => {
                    piece.style.transform = 'translateX(100px) rotate(720deg) scale(1.2)';
                    setTimeout(() => {
                        piece.style.transform = '';
                    }, 1500);
                }, index * 200);
            });
        }

        function moveDominoFireworks() {
            dominoPieces.forEach((piece, index) => {
                setTimeout(() => {
                    piece.style.transform = `translateX(${Math.random() * 200 - 100}px) translateY(${Math.random() * 200 - 100}px) rotate(${Math.random() * 720}deg) scale(1.3)`;
                    piece.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
                    setTimeout(() => {
                        piece.style.transform = '';
                        piece.style.background = 'white';
                    }, 2000);
                }, index * 150);
            });
        }

        function moveDominoDefault() {
            dominoPieces.forEach((piece, index) => {
                setTimeout(() => {
                    piece.classList.add('moving');
                    setTimeout(() => {
                        piece.classList.remove('moving');
                    }, 800);
                }, index * 200);
            });
        }

        // Función principal para activar el dominó
        function activateDomino() {
            const input = document.getElementById('numberInput');
            const resultDisplay = document.getElementById('resultDisplay');
            const decimal = parseInt(input.value) || 0;
            
            if (decimal < 0 || decimal > 255) {
                resultDisplay.textContent = 'Por favor ingresa un número entre 0 y 255';
                resultDisplay.style.background = 'rgba(239, 68, 68, 0.2)';
                resultDisplay.style.borderColor = '#ef4444';
                return;
            }
            
            const binary = decimalToBinary(decimal);
            
            // Mostrar proceso de conversión
            showConversionProcess(decimal);
            
            // Actualizar display principal
            setTimeout(() => {
                resultDisplay.textContent = `${decimal} en binario = ${binary}`;
                resultDisplay.style.background = 'rgba(16, 185, 129, 0.2)';
                resultDisplay.style.borderColor = '#10b981';
                resultDisplay.classList.add('pulse');
                
                setTimeout(() => {
                    resultDisplay.classList.remove('pulse');
                }, 600);
            }, 2000);
            
            // Ejecutar animación y sonido
            setTimeout(() => {
                playSound(binary);
                animateDomino(binary);
            }, 2500);
        }

        // Inicializar cuando la página cargue
        window.addEventListener('load', initGame);