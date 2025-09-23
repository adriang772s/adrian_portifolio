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
            // Saudações
            'ola': 'Olá! Bem-vindo(a) ao meu portfólio de cibersegurança! Como posso ajudá-lo(a) hoje?',
            'oi': 'Oi! Prazer em falar com você! O que gostaria de saber sobre meus serviços de cibersegurança?',
            'bom dia': 'Bom dia! Espero que esteja tendo um ótimo dia! Em que posso ajudá-lo(a)?',
            'boa tarde': 'Boa tarde! Como posso auxiliá-lo(a) hoje?',
            'boa noite': 'Boa noite! O que gostaria de saber sobre cibersegurança?',
            
            // Habilidades e competências
            'habilidades': 'Minhas principais habilidades incluem: Penetration Testing, análise de vulnerabilidades, hardening de sistemas Linux, OSINT (Open Source Intelligence), desenvolvimento de ferramentas de segurança, análise forense digital e implementação de políticas de segurança.',
            'skills': 'Tenho expertise em Penetration Testing, análise de vulnerabilidades, hardening de sistemas Linux, OSINT e desenvolvimento de ferramentas de segurança.',
            'competencias': 'Sou especialista em testes de invasão, análise de código, segurança de redes, criptografia, análise de malware e consultoria em segurança da informação.',
            'pentest': 'Realizo testes de invasão completos incluindo: reconhecimento, varredura, exploração de vulnerabilidades, pós-exploração e elaboração de relatórios detalhados com recomendações de correção.',
            'linux': 'Especialista em hardening e segurança de sistemas Linux, configuração de firewalls, monitoramento de logs, auditoria de sistemas e implementação de controles de acesso.',
            
            // Projetos
            'projetos': 'Desenvolvi vários projetos interessantes: scanner de vulnerabilidades automatizado, framework de pentest personalizado, sistema de monitoramento de rede em tempo real, toolkit criptográfico e ferramentas de OSINT customizadas.',
            'portfolio': 'Meu portfólio inclui projetos de automação de testes de segurança, desenvolvimento de exploits, análise de malware, implementação de honeypots e criação de dashboards de segurança.',
            'trabalhos': 'Já trabalhei em projetos de auditoria para empresas de diversos setores, implementação de SOCs, desenvolvimento de políticas de segurança e treinamentos corporativos.',
            
            // Experiência
            'experiencia': 'Trabalho há mais de 5 anos na área de cibersegurança, com experiência em testes de invasão, análise forense, implementação de medidas de segurança e consultoria para empresas de diferentes portes.',
            'carreira': 'Minha trajetória inclui trabalhos como analista de segurança, pentester, consultor e desenvolvedor de ferramentas de segurança. Sempre focado em estar atualizado com as últimas ameaças.',
            'tempo': 'Atuo na área há mais de 5 anos, sempre me mantendo atualizado com as últimas tendências e ameaças do cenário de cibersegurança.',
            
            // Contato - CORRIGIDO
            'contato': 'Você pode entrar em contato comigo através do formulário no site, enviando um email para aadrian772s@gmail.com ou me encontrando nas redes sociais listadas no portfólio.',
            'email': 'Meu email principal é aadrian772s@gmail.com. Também respondo através do formulário de contato aqui no site!',
            'telefone': 'Para contato direto, prefira o email aadrian772s@gmail.com ou use o formulário de contato. Retorno rapidamente!',
            'whatsapp': 'O melhor canal é o email aadrian772s@gmail.com. Uso o Whatsapp apenas para clientes em projetos ativos.',
            
            // Serviços
            'servicos': 'Ofereço diversos serviços: pentests completos, auditoria de segurança, consultoria especializada, treinamentos corporativos, desenvolvimento de ferramentas personalizadas e análise forense digital.',
            'preco': 'Os valores variam conforme o escopo e complexidade do projeto. Entre em contato para um orçamento personalizado baseado nas suas necessidades específicas.',
            'orcamento': 'Posso preparar um orçamento detalhado após entender melhor suas necessidades. Use o formulário de contato ou me envie um email!',
            'consultoria': 'Ofereço consultoria especializada em implementação de políticas de segurança, análise de riscos, compliance com normas de segurança e treinamento de equipes.',
            'auditoria': 'Realizo auditorias completas de segurança incluindo: avaliação de infraestrutura, análise de código, testes de configuração e relatórios executivos detalhados.',
            
            // Tecnologias
            'ferramentas': 'Uso diversas ferramentas como: Nmap, Metasploit, Burp Suite, Wireshark, Kali Linux, OWASP ZAP, Nessus, OpenVAS, Maltego, e muitas ferramentas customizadas que desenvolvi.',
            'tecnologias': 'Trabalho com Python, Bash, PowerShell, Docker, Kubernetes, AWS Security, penetration testing frameworks, SIEM tools e diversas distribuições Linux.',
            'python': 'Python é uma das minhas principais linguagens para desenvolvimento de ferramentas de segurança, automação de testes e análise de dados de segurança.',
            
            // Certificações e formação
            'certificacoes': 'Possuo diversas certificações na área de segurança incluindo CEH, OSCP, e estou sempre estudando para novas certificações. A área exige atualização constante!',
            'formacao': 'Formado em Segurança da Informação com especializações em Ethical Hacking e Forense Digital. Sempre investindo em novos cursos e certificações.',
            'estudos': 'Estudo constantemente através de laboratórios práticos, CTFs, cursos especializados e acompanhamento das últimas vulnerabilidades descobertas.',
            
            // Disponibilidade
            'disponibilidade': 'Estou disponível para novos projetos! Entre em contato para discutirmos como posso ajudar a melhorar a segurança da sua empresa.',
            'prazo': 'Os prazos variam conforme a complexidade do projeto. Sempre trabalho com cronogramas realistas e mantenho comunicação constante sobre o andamento.',
            'urgencia': 'Para casos urgentes, posso priorizar o atendimento. Entre em contato explicando a situação e veremos a melhor forma de ajudar rapidamente.',
            
            // Metodologia
            'metodologia': 'Sigo metodologias reconhecidas como OWASP Testing Guide, NIST Cybersecurity Framework e PTES para garantir testes completos e organizados.',
            'relatorio': 'Todos os projetos incluem relatórios detalhados com: sumário executivo, descrição técnica das vulnerabilidades, evidências, impacto e recomendações de correção.',
            'processo': 'Meu processo inclui: reunião inicial, definição de escopo, execução dos testes, análise dos resultados, elaboração do relatório e reunião de apresentação dos achados.',
            
            // Agradecimentos
            'obrigado': 'Eu que agradeço pelo interesse! Estou aqui para ajudar com qualquer dúvida sobre cibersegurança.',
            'obrigada': 'Eu que agradeço! Fico feliz em poder ajudar. Tem mais alguma pergunta?',
            'valeu': 'Disponha! Qualquer coisa, é só falar. Estou aqui para ajudar!',
            
            // Despedidas
            'tchau': 'Até logo! Foi um prazer conversar. Não hesite em entrar em contato quando precisar!',
            'ate logo': 'Até logo! Espero poder ajudá-lo(a) em breve. Tenha um ótimo dia!',
            'bye': 'Bye! Obrigado pela conversa. Estarei aqui quando precisar!'
        };
        
        trigger.addEventListener('click', () => {
            window.classList.toggle('active');
        });
        
        const addMessage = (text, isUser = false) => {
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
            messageDiv.innerHTML = text;
            messages.appendChild(messageDiv);
            messages.scrollTop = messages.scrollHeight;
        };
        
        const getResponse = (message) => {
            const lowerMessage = message.toLowerCase();
            
            // Procura por palavras-chave na mensagem
            for (const [key, response] of Object.entries(responses)) {
                if (lowerMessage.includes(key)) {
                    return response;
                }
            }
            
            // Respostas para perguntas específicas que não foram cobertas
            if (lowerMessage.includes('como') && lowerMessage.includes('funciona')) {
                return 'Trabalho seguindo metodologias reconhecidas do mercado. Primeiro fazemos uma reunião para entender suas necessidades, depois defino o escopo, executo os testes e entrego um relatório completo com recomendações.';
            }
            
            if (lowerMessage.includes('quanto') && (lowerMessage.includes('custa') || lowerMessage.includes('cobra'))) {
                return 'Os valores dependem do escopo do projeto. Posso fazer um orçamento personalizado após entender suas necessidades. Entre em contato pelo formulário ou email!';
            }
            
            if (lowerMessage.includes('tempo') || lowerMessage.includes('demora')) {
                return 'O tempo varia conforme a complexidade do projeto. Um pentest básico pode levar de 3-5 dias, enquanto auditorias completas podem precisar de 2-3 semanas. Sempre defino prazos realistas no início.';
            }
            
            return 'Interessante! Para informações mais específicas sobre esse assunto, recomendo usar o formulário de contato ou me enviar um email diretamente em aadrian772s@gmail.com. Assim posso dar uma resposta mais detalhada e personalizada!';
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
        
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = form.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            const formData = new FormData(form);
            
            // Dados do formulário
            const contactData = {
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject'),
                message: formData.get('message'),
                timestamp: new Date().toLocaleString('pt-BR'),
                recipientEmail: 'aadrian772s@gmail.com' // EMAIL CORRETO
            };
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;
            
            try {
                // ENVIA EMAIL REAL
                const success = await this.sendEmail(contactData);
                
                if (success) {
                    this.showNotification('✅ Mensagem enviada com sucesso! Retornarei o contato em breve.', 'success');
                    form.reset();
                } else {
                    throw new Error('Falha no envio');
                }
                
            } catch (error) {
                console.error('Erro ao enviar email:', error);
                // MENSAGEM DE ERRO COM EMAIL CORRETO
                this.showNotification('❌ Erro ao enviar mensagem. Tente novamente ou envie diretamente para aadrian772s@gmail.com', 'error');
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    async sendEmail(data) {
        try {
            // Verifica se o EmailJS está carregado
            if (typeof emailjs === 'undefined') {
                console.error('EmailJS não está carregado. Verifique se o script foi incluído no HTML.');
                return false;
            }

            // Envia o email usando EmailJS
            const response = await emailjs.send(
                'service_cybersec', // Service ID (configure no EmailJS)
                'template_contact', // Template ID (configure no EmailJS)
                {
                    to_email: 'aadrian772s@gmail.com', // EMAIL CORRETO
                    from_name: data.name,
                    from_email: data.email,
                    reply_to: data.email,
                    subject: data.subject || 'Nova mensagem do portfólio',
                    message: data.message,
                    timestamp: data.timestamp,
                    user_agent: navigator.userAgent,
                    page_url: window.location.href
                }
            );

            console.log('✅ Email enviado com sucesso:', response);
            return true;

        } catch (error) {
            console.error('❌ Erro ao enviar email:', error);
            
            // Fallback: tenta usar Formspree como alternativa
            try {
                const formspreeResponse = await fetch('https://formspree.io/f/xanydorq', {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        email: data.email,
                        name: data.name,
                        subject: data.subject,
                        message: data.message,
                        _replyto: data.email,
                        _subject: `[PORTFÓLIO] ${data.subject || 'Nova mensagem'}`
                    })
                });

                if (formspreeResponse.ok) {
                    console.log('✅ Email enviado via Formspree (fallback)');
                    return true;
                }
            } catch (fallbackError) {
                console.error('❌ Fallback também falhou:', fallbackError);
            }

            return false;
        }
    }

    showNotification(message, type = 'info') {
        // Remove notificação existente se houver
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Cria nova notificação
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: ${type === 'success' ? '#00ff41' : type === 'error' ? '#ff4444' : '#0099ff'};
            color: ${type === 'success' ? '#000' : '#fff'};
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            font-family: 'Orbitron', monospace;
            font-weight: bold;
            max-width: 400px;
            animation: slideInRight 0.3s ease;
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Remove após 5 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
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
    // 🔑 INICIALIZA O EMAILJS - SUBSTITUA "SUA_PUBLIC_KEY_AQUI" PELA SUA CHAVE REAL
    if (typeof emailjs !== 'undefined') {
        emailjs.init("n72pm_w8_fSo591wd"); // ← COLOQUE SUA PUBLIC KEY AQUI
        console.log('📧 EmailJS inicializado com sucesso!');
    } else {
        console.warn('⚠️ EmailJS não carregado. Verifique se o script está incluído no HTML.');
        console.warn('👉 Adicione no HTML: <script src="https://cdn.emailjs.com/npm/@emailjs/browser@4/dist/email.min.js"></script>');
    }
    
    new CyberPortfolio();
});

// Console easter egg
console.log('%c🔐 Welcome to Adrian\'s Cybersecurity Portfolio! 🔐', 
            'color: #00ff41; font-size: 16px; font-weight: bold;');
console.log('%cInterested in the code? Let\'s connect at aadrian772s@gmail.com!', 
            'color: #00ff41; font-size: 12px;');

// Adiciona estilos CSS para as notificações
if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .notification {
            cursor: pointer;
            transition: transform 0.2s ease;
        }
        
        .notification:hover {
            transform: scale(1.02);
        }
    `;
    document.head.appendChild(style);
}
