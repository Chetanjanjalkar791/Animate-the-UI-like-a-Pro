// Animation Manager Class
class AnimationManager {
    constructor() {
        this.setupIntersectionObserver();
        this.setupEventListeners();
        this.setupHoverAnimations();
    }

    setupIntersectionObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    this.triggerCustomAnimation(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });
    }

    setupEventListeners() {
        // Initialize animations on load
        document.addEventListener('DOMContentLoaded', () => {
            this.initializeAnimations();
        });

        // Re-run animations on scroll
        window.addEventListener('scroll', () => {
            this.checkForAnimations();
        });
    }

    initializeAnimations() {
        // Observe sections for scroll animations
        const sections = [
            '.hero',
            '.features',
            '.section-title',
            '.feature-card',
            '.footer',
            '.footer-section'
        ];

        sections.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => this.observer.observe(el));
        });
    }

    triggerCustomAnimation(element) {
        // Add custom animations based on element type
        if (element.classList.contains('feature-card')) {
            this.animateFeatureCard(element);
        } else if (element.classList.contains('hero')) {
            this.animateHero(element);
        }
    }

    animateFeatureCard(card) {
        const icon = card.querySelector('i');
        const heading = card.querySelector('h3');
        const text = card.querySelector('p');

        // Animate icon with bounce effect
        if (icon) {
            icon.style.animation = 'iconBounce 0.6s cubic-bezier(0.36, 0, 0.66, -0.56) forwards';
            setTimeout(() => {
                icon.style.animation = 'none';
                icon.style.transform = 'scale(1)';
            }, 600);
        }

        // Stagger animations of text elements
        if (heading) heading.style.animation = 'slideRight 0.5s ease forwards 0.3s';
        if (text) text.style.animation = 'slideRight 0.5s ease forwards 0.5s';
    }

    animateHero(hero) {
        const title = hero.querySelector('h1');
        const description = hero.querySelector('p');
        const button = hero.querySelector('.btn');

        if (title) title.style.animation = 'fadeInDown 0.8s ease forwards';
        if (description) description.style.animation = 'fadeInUp 0.8s ease forwards 0.3s';
        if (button) button.style.animation = 'fadeInUp 0.8s ease forwards 0.6s';
    }

    setupHoverAnimations() {
        // Feature cards hover animation
        const featureCards = document.querySelectorAll('.feature-card');
        featureCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.triggerHoverAnimation(card);
            });
        });

        // CTA button hover animation
        const ctaButtons = document.querySelectorAll('.btn, .cta-link');
        ctaButtons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                this.triggerButtonAnimation(button);
            });
        });
    }

    triggerHoverAnimation(element) {
        const icon = element.querySelector('i');
        if (icon) {
            icon.style.animation = 'iconPop 0.3s ease forwards';
            setTimeout(() => {
                icon.style.animation = '';
            }, 300);
        }
    }

    triggerButtonAnimation(button) {
        button.style.animation = 'buttonPulse 0.3s ease';
        setTimeout(() => {
            button.style.animation = '';
        }, 300);
    }

    checkForAnimations() {
        const scrollPosition = window.scrollY + window.innerHeight;
        
        // Animate elements when they come into view
        document.querySelectorAll('.feature-card, .section-title, .footer-section').forEach(element => {
            const elementPosition = element.offsetTop + element.offsetHeight / 2;
            
            if (scrollPosition > elementPosition && !element.classList.contains('animated')) {
                element.classList.add('animated');
                this.triggerCustomAnimation(element);
            }
        });
    }
}

// Initialize animations
const animationManager = new AnimationManager();

// Add necessary keyframes to the document
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes iconBounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }

    @keyframes slideRight {
        from { opacity: 0; transform: translateX(-20px); }
        to { opacity: 1; transform: translateX(0); }
    }

    @keyframes fadeInDown {
        from { opacity: 0; transform: translateY(-30px); }
        to { opacity: 1; transform: translateY(0); }
    }

    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
    }

    @keyframes iconPop {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
    }

    @keyframes buttonPulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(styleSheet);
