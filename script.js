// Czekaj na załadowanie DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // Efekt przewijania paska nawigacyjnego
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Menu hamburger na urządzeniach mobilnych
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navButtons = document.querySelector('.nav-buttons');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            navButtons.classList.toggle('active');
        });
    }
    
    // Płynne przewijanie do kotwic
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Animacje przewijania
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Obserwuj elementy wymagające animacji
    const animateElements = document.querySelectorAll('.feature-card, .product-card, .pricing-card, .about-content, .contact-content');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Animacja liczenia liczb
    function animateNumbers() {
        const numberElements = document.querySelectorAll('.stat-number, .about-stat .stat-number');
        
        numberElements.forEach(element => {
            const finalNumber = element.textContent;
            const isCurrency = finalNumber.includes('€');
            const isPercentage = finalNumber.includes('%');
            const isPlus = finalNumber.includes('+');
            const isB = finalNumber.includes('B');
            
            let numericValue = finalNumber.replace(/[^\d.]/g, '');
            let suffix = '';
            
            if (isCurrency) suffix = '€';
            if (isPercentage) suffix = '%';
            if (isPlus) suffix = '+';
            if (isB) suffix = 'B+';
            
            const startValue = 0;
            const duration = 2000;
            const startTime = performance.now();
            
            function updateNumber(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                const currentValue = startValue + (numericValue - startValue) * progress;
                element.textContent = Math.floor(currentValue) + suffix;
                
                if (progress < 1) {
                    requestAnimationFrame(updateNumber);
                }
            }
            
            requestAnimationFrame(updateNumber);
        });
    }
    
    // Uruchom animację liczb gdy sekcja hero wejdzie w widok
    const heroSection = document.querySelector('.hero');
    const heroObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(animateNumbers, 500);
                heroObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    if (heroSection) {
        heroObserver.observe(heroSection);
    }
    
    // Obsługa przesyłania formularza
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Pobierz dane formularza
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const subject = this.querySelector('input[placeholder="Temat"]').value;
            const message = this.querySelector('textarea').value;
            
            // Prosta walidacja formularza
            if (!name || !email || !message) {
                showNotification('Proszę wypełnić wszystkie wymagane pola', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Proszę wprowadzić prawidłowy adres email', 'error');
                return;
            }
            
            // Symulacja przesyłania formularza
            showNotification('Wysyłanie wiadomości...', 'info');
            
            setTimeout(() => {
                showNotification('Wiadomość została wysłana pomyślnie! Odpowiemy wkrótce.', 'success');
                this.reset();
            }, 2000);
        });
    }
    
    // Funkcja walidacji email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // System powiadomień
    function showNotification(message, type = 'info') {
        // Usuń istniejące powiadomienie
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Utwórz nowe powiadomienie
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Dodaj style
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 300px;
        `;
        
        document.body.appendChild(notification);
        
        // Animacja wyświetlania
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Zdarzenie przycisku zamknięcia
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Automatyczne zamknięcie
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(400px)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
    
    // Efekt kliknięcia przycisku
    document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline').forEach(button => {
        button.addEventListener('click', function(e) {
            // Utwórz efekt fali
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Dodaj CSS animacji fali
    if (!document.querySelector('#ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Wzmocnienie efektu hover kart cenowych
    document.querySelectorAll('.pricing-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Wzmocnienie efektu hover kart funkcji
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        });
    });
    
    // Wzmocnienie efektu hover kart produktów
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        });
    });
    
    // Inicjalizacja po załadowaniu strony
    window.addEventListener('load', function() {
        // Dodaj klasę załadowania strony
        document.body.classList.add('loaded');
        
        // Inicjalizuj etykiety narzędzi (jeśli istnieją)
        initializeTooltips();
    });
    
    // Inicjalizacja etykiet narzędzi
    function initializeTooltips() {
        const tooltipElements = document.querySelectorAll('[data-tooltip]');
        
        tooltipElements.forEach(element => {
            element.addEventListener('mouseenter', function(e) {
                const tooltip = document.createElement('div');
                tooltip.className = 'tooltip';
                tooltip.textContent = this.getAttribute('data-tooltip');
                
                tooltip.style.cssText = `
                    position: absolute;
                    background: #1e293b;
                    color: white;
                    padding: 8px 12px;
                    border-radius: 6px;
                    font-size: 0.875rem;
                    white-space: nowrap;
                    z-index: 1000;
                    pointer-events: none;
                    opacity: 0;
                    transition: opacity 0.2s ease;
                `;
                
                document.body.appendChild(tooltip);
                
                const rect = this.getBoundingClientRect();
                tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
                tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
                
                setTimeout(() => {
                    tooltip.style.opacity = '1';
                }, 10);
                
                this._tooltip = tooltip;
            });
            
            element.addEventListener('mouseleave', function() {
                if (this._tooltip) {
                    this._tooltip.remove();
                    this._tooltip = null;
                }
            });
        });
    }
    
    // Responsywne menu nawigacyjne
    function handleResize() {
        if (window.innerWidth > 768) {
            navMenu.classList.remove('active');
            navButtons.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
    
    window.addEventListener('resize', handleResize);
    
    // Dodaj niektóre klasy CSS do animacji
    document.documentElement.style.setProperty('--scroll-behavior', 'smooth');
    
    // Optymalizacja wydajności: ograniczenie zdarzeń przewijania
    let ticking = false;
    
    function updateOnScroll() {
        // Tutaj można dodać kod optymalizacji wydajności podczas przewijania
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
    
    // Funkcja karuzeli sekcji hero
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    
    function showSlide(index) {
        // Usuń wszystkie klasy active
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Dodaj klasę active do bieżącego slajdu i wskaźnika
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        
        currentSlide = index;
    }
    
    // Kliknij wskaźnik aby przełączyć obraz
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
        });
    });
    
    // Automatyczna karuzela
    function autoSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    // Automatyczne przełączanie co 5 sekund
    setInterval(autoSlide, 5000);
    
    // Funkcja animacji opinii użytkowników
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    // Inicjalizuj animację opinii użytkowników
    function initTestimonials() {
        if (testimonialCards.length > 0) {
            // Użyj Intersection Observer aby wyzwolić animację
            const testimonialObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const card = entry.target;
                        const delay = parseInt(card.getAttribute('data-delay')) || 0;
                        
                        setTimeout(() => {
                            card.classList.add('animate');
                        }, delay);
                        
                        // Po wyzwoleniu animacji przestań obserwować
                        testimonialObserver.unobserve(card);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });
            
            // Obserwuj wszystkie karty opinii
            testimonialCards.forEach(card => {
                testimonialObserver.observe(card);
            });
        }
    }
    
    // Inicjalizuj opinie użytkowników
    initTestimonials();
    
    console.log('Strona platformy inwestycyjnej została załadowana!');
    console.log('Animacja opinii użytkowników została zainicjalizowana, znaleziono', testimonialCards.length, 'opinii');
});
