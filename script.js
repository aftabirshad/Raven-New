document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const cursorGlow = document.querySelector('.cursor-glow');
    
    let currentTheme = 'dark';
    
    function setTheme(theme) {
        body.setAttribute('data-theme', theme);
        currentTheme = theme;
        
        if (theme === 'light') {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
        
        localStorage.setItem('theme', theme);
    }
    
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(3, 3, 3, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(208, 161, 61, 0.1)';
        } else {
            navbar.style.background = 'rgba(3, 3, 3, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            
            if (targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            } else {
                window.open(targetId, '_blank');
            }
            
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
    
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX - 10 + 'px';
        cursorGlow.style.top = e.clientY - 10 + 'px';
    });
    
    function isMobile() {
        return window.innerWidth <= 768 || 'ontouchstart' in window;
    }
    
    if (isMobile()) {
        cursorGlow.style.display = 'none';
    }
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.stat-card, .work-card, .about-text');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
    
    const workCards = document.querySelectorAll('.work-card');
    workCards.forEach((card, index) => {
        const handleHover = () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
            card.style.boxShadow = '0 25px 50px rgba(208, 161, 61, 0.3)';
        };
        
        const handleLeave = () => {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
        };
        
        card.addEventListener('mouseenter', handleHover);
        card.addEventListener('mouseleave', handleLeave);
        card.addEventListener('touchstart', handleHover);
        card.addEventListener('touchend', handleLeave);
    });
    
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        const handleStatHover = () => {
            card.style.transform = 'translateY(-15px) rotateY(5deg)';
            card.style.boxShadow = '0 30px 60px rgba(208, 161, 61, 0.25)';
        };
        
        const handleStatLeave = () => {
            card.style.transform = 'translateY(0) rotateY(0deg)';
            card.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
        };
        
        card.addEventListener('mouseenter', handleStatHover);
        card.addEventListener('mouseleave', handleStatLeave);
        card.addEventListener('touchstart', handleStatHover);
        card.addEventListener('touchend', handleStatLeave);
    });
    
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.style.background = 'linear-gradient(135deg, #b8941f 0%, #d0a13d 100%)';
        
        setTimeout(() => {
            submitBtn.textContent = 'Message Sent!';
            submitBtn.style.background = 'linear-gradient(135deg, #28a745 0%, #20c997 100%)';
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = 'linear-gradient(135deg, #d0a13d 0%, #f3efe4 100%)';
                contactForm.reset();
            }, 2000);
        }, 1500);
    });
    
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateX(15px) scale(1.05)';
            link.style.boxShadow = '0 5px 15px rgba(208, 161, 61, 0.3)';
        });
        
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateX(0) scale(1)';
            link.style.boxShadow = 'none';
        });
    });
    
    function createFloatingParticles() {
        const particleContainer = document.createElement('div');
        particleContainer.style.position = 'fixed';
        particleContainer.style.top = '0';
        particleContainer.style.left = '0';
        particleContainer.style.width = '100%';
        particleContainer.style.height = '100%';
        particleContainer.style.pointerEvents = 'none';
        particleContainer.style.zIndex = '1';
        document.body.appendChild(particleContainer);
        
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = Math.random() * 4 + 1 + 'px';
            particle.style.height = particle.style.width;
            particle.style.background = 'rgba(208, 161, 61, 0.3)';
            particle.style.borderRadius = '50%';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animation = `float ${Math.random() * 10 + 10}s linear infinite`;
            particleContainer.appendChild(particle);
        }
    }
    
    createFloatingParticles();
    
    const heroImage = document.querySelector('.hero-image img');
    if (heroImage) {
        heroImage.addEventListener('mouseenter', () => {
            heroImage.style.transform = 'scale(1.08) rotate(3deg)';
            heroImage.style.boxShadow = '0 0 60px rgba(208, 161, 61, 0.8), inset 0 0 50px rgba(208, 161, 61, 0.2)';
        });
        
        heroImage.addEventListener('mouseleave', () => {
            heroImage.style.transform = 'scale(1) rotate(0deg)';
            heroImage.style.boxShadow = '0 0 30px rgba(208, 161, 61, 0.3), inset 0 0 50px rgba(208, 161, 61, 0.1)';
        });
    }
    
    const roleItems = document.querySelectorAll('.role-item');
    roleItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 3}s`;
    });
    
    const logo = document.querySelector('.nav-logo img');
    if (logo) {
        logo.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    function addRippleEffect(element) {
        element.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    }
    
    const buttons = document.querySelectorAll('.submit-btn, .theme-btn');
    buttons.forEach(addRippleEffect);
    
    const style = document.createElement('style');
    style.textContent = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(208, 161, 61, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .nav-menu.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(3, 3, 3, 0.98);
            padding: 20px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
            backdrop-filter: blur(20px);
            border-top: 1px solid rgba(208, 161, 61, 0.2);
        }
        
        .nav-menu.active .nav-link {
            padding: 15px 0;
            border-bottom: 1px solid rgba(208, 161, 61, 0.1);
            text-align: center;
            font-size: 1.1rem;
        }
        
        .nav-menu.active .nav-link:last-child {
            border-bottom: none;
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            33% { transform: translateY(-10px) rotate(1deg); }
            66% { transform: translateY(5px) rotate(-1deg); }
        }
    `;
    document.head.appendChild(style);
    
    window.addEventListener('load', () => {
        const loader = document.createElement('div');
        loader.style.position = 'fixed';
        loader.style.top = '0';
        loader.style.left = '0';
        loader.style.width = '100%';
        loader.style.height = '100%';
        loader.style.background = '#030303';
        loader.style.zIndex = '10000';
        loader.style.display = 'flex';
        loader.style.alignItems = 'center';
        loader.style.justifyContent = 'center';
        loader.innerHTML = `
            <div style="text-align: center;">
                <img src="https://images.hive.blog/DQmapoeTpxt2f4zzm9u58kTTXuBreWRFw4Y4vjwQMAyZnYE/Raven%20Logo%20Gold%20(3).png" 
                     style="width: 100px; height: 100px; animation: pulse 2s infinite;" alt="Loading">
                <div style="color: #d0a13d; font-size: 1.2rem; margin-top: 20px; font-family: 'Orbitron', monospace;">
                    Entering the world of Raven...
                </div>
            </div>
        `;
        document.body.appendChild(loader);
        
        setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.transition = 'opacity 1s ease';
            setTimeout(() => {
                loader.remove();
            }, 1000);
        }, 2000);
    });
});
