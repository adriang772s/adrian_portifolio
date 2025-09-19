  // Portfolio functionality
        class CyberPortfolio {
            constructor() {
                this.init();
            }

            init() {
                this.setupLoader();
                this.setupMatrixBackground();
                this.setupNavigation();
                this.setupAnimations();
                this.setupChatbot();
                this.setupContactForm();
                this.setupTypewriter();
            }

            setupLoader() {
                setTimeout(() => {
                    const loader = document.getElementById('loader');
                    loader.style.opacity = '0';
                    setTimeout(() => {
                        loader.style.display = 'none';
                    }, 500);
                }, 2000);
            }

            setupMatrixBackground() {
                const canvas = document.getElementById('matrix');
                const ctx = canvas.getContext('2d');
                
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
                
                const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()'.split('');
                const fontSize = 10;
                const columns = canvas.width / fontSize;
                const drops = [];
                
                for (let i = 0; i < columns; i++) {
                    drops[i] = 1;
                }
                
                const drawMatrix = () => {
                    ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    
                    ctx.fillStyle = '#00ff41';
                    ctx.font = fontSize + 'px monospace';
                    
                    for (let i = 0; i < drops.length; i++) {
                        const text = chars[Math.floor(Math.random() * chars.length)];
                        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                        
                        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                            drops[i] = 0;
                        }
                        drops[i]++;
                    }
                };
                
                setInterval(drawMatrix, 35);
                
                window.addEventListener('resize', () => {
                    canvas.width = window.innerWidth;
                    canvas.height = window.innerHeight;
                });
            }

            setupNavigation() {
                const navLinks = document.querySelectorAll('.nav-link');
                const sections = document.querySelectorAll('section');
                
                // Smooth scroll
                navLinks.forEach(link => {
                    link.addEventListener('click', (e) => {
                        e.preventDefault();
                        const targetId = link.getAttribute('href').substring(1);
                        const targetSection = document.getElementById(targetId);
                        
                        if (targetSection) {
                            targetSection.scrollIntoView({
                                behavior: 'smooth'
                            });
                        }
                    });
                });
                
                // Active link tracking
                const observerOptions = {
                    threshold: 0.5
                };
                
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            navLinks.forEach(link => link.classList.remove('active'));
                            const activeLink = document.querySelector(`a[href="#${entry.target.id}"]`);
                            if (activeLink) activeLink.classList.add('active');
                        }
                    });
                }, observerOptions);
                
                sections.forEach(section => observer.observe(section));
                
                // Header scroll effect
                window.addEventListener('scroll', () => {
                    const header = document.getElementById('header');
                    if (window.scrollY > 100) {
                        header.style.background = 'rgba(10, 10, 10, 0.98)';
                    } else {
                        header.style.background = 'rgba(10, 10, 10, 0.95)';
                    }
                });
            }

            setupAnimations() {
                const observerOptions = {
                    threshold: 0.1,
                    rootMargin: '0px 0px -50px 0px'
                };
                
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                        }
                    });
                }, observerOptions);
                
                document.querySelectorAll('.fade-in').forEach(el => {
                    observer.observe(el);
                });
            }

            setupChatbot() {
                const trigger = document.getElementById('chatbotTrigger');
                const window = document.getElementById('chatbotWindow');
                const input = document.getElementById('chatbotInput');
                const messages = document.getElementById('chatbotMessages');
                
                const responses = {
                    'habilidades': 'Tenho expertise em Penetration Testing, análise de vulnerabilidades, hardening de sistemas Linux, OSINT e desenvolvimento de ferramentas de segurança.',
                    'projetos': 'Desenvolvi vários projetos incluindo scanners de vulnerabilidade, frameworks de pentest automatizado, sistemas de monitoramento de rede e toolkits criptográficos.',
                    'experiencia': 'Trabalho há mais de 5 anos na área de cibersegurança, com foco em testes de invasão, análise forense e implementação de medidas de segurança.',
                    'contato': 'Pode entrar em contato através do formulário no site, email adrian@cybersec.dev ou pelas redes sociais listadas.',
                    'servicos': 'Ofereco serviços de pentest, auditoria de segurança, consultoria em cibersegurança, treinamentos e desenvolvimento de ferramentas personalizadas.'
                };
                
                trigger.addEventListener('click', () => {
                    window.classList.toggle('active');
                });
                
                const addMessage = (text, isUser = false) => {
                    const messageDiv = document.createElement('div');
                    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
                    messageDiv.textContent = text;
                    messages.appendChild(messageDiv);
                    messages.scrollTop = messages.scrollHeight;
                };
                
                const getResponse = (message) => {
                    const lowerMessage = message.toLowerCase();
                    
                    for (const [key, response] of Object.entries(responses)) {
                        if (lowerMessage.includes(key)) {
                            return response;
                        }
                    }
                    
                    return 'Obrigado pela pergunta! Para informações mais específicas, utilize o formulário de contato ou me envie um email diretamente.';
                };
                
                input.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter' && input.value.trim()) {
                        const userMessage = input.value.trim();
                        addMessage(userMessage, true);
                        
                        setTimeout(() => {
                            const botResponse = getResponse(userMessage);
                            addMessage(botResponse);
                        }, 500);
                        
                        input.value = '';
                    }
                });
            }

            setupContactForm() {
                const form = document.getElementById('contactForm');
                
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    
                    const submitBtn = form.querySelector('.submit-btn');
                    const originalText = submitBtn.innerHTML;
                    
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
                    submitBtn.disabled = true;
                    
                    setTimeout(() => {
                        alert('Mensagem enviada com sucesso! Retornarei o contato em breve.');
                        form.reset();
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                    }, 2000);
                });
            }

            setupTypewriter() {
                const nameElement = document.getElementById('typewriter-name');
                const missionElement = document.getElementById('typewriter-mission');
                
                if (nameElement && missionElement) {
                    // Simple typewriter effect already handled by CSS animation
                    setTimeout(() => {
                        nameElement.style.animation = 'none';
                        missionElement.style.animation = 'none';
                    }, 3000);
                }
            }
        }

        // Initialize portfolio when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            new CyberPortfolio();
        });

        // Console easter egg
        console.log('%c🔐 Welcome to Adrian\'s Cybersecurity Portfolio! 🔐', 
                    'color: #00ff41; font-size: 16px; font-weight: bold;');
        console.log('%cInterested in the code? Let\'s connect!', 
                    'color: #00ff41; font-size: 12px;');