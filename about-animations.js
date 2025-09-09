class AboutPageAnimations {
    constructor() {
        this.setupIntersectionObserver();
        this.setupEventListeners();
        this.addDynamicStyles();
    }

    setupIntersectionObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                }
            });
        }, {
            threshold: 0.2
        });
    }

    setupEventListeners() {
        document.addEventListener('DOMContentLoaded', () => {
            this.initializeAnimations();
            this.setupHoverEffects();
        });
    }

    initializeAnimations() {
        // Initialize all animated elements
        const elements = document.querySelectorAll('.hero, .about h2, .about p, .card, .team h2, .team-member');
        elements.forEach(element => {
            element.style.opacity = '0';
            this.observer.observe(element);
        });

        // Special handling for about cards
        const cards = document.querySelectorAll('.card');
        cards.forEach((card, index) => {
            card.style.transitionDelay = `${index * 0.2}s`;
        });

        // Special handling for team members
        const teamMembers = document.querySelectorAll('.team-member');
        teamMembers.forEach((member, index) => {
            member.style.transitionDelay = `${index * 0.2}s`;
        });
    }

    animateElement(element) {
        // Define animation based on element type
        if (element.classList.contains('hero')) {
            this.animateHero(element);
        } else if (element.classList.contains('card')) {
            this.animateCard(element);
        } else if (element.classList.contains('team-member')) {
            this.animateTeamMember(element);
        } else {
            // Default animation for other elements
            element.style.animation = 'fadeInUp 0.8s ease forwards';
        }
    }

    animateHero(hero) {
        const h1 = hero.querySelector('h1');
        if (h1) {
            h1.style.animation = 'heroTitleAnimation 1.2s ease forwards';
        }
    }

    animateCard(card) {
        card.style.animation = 'cardEntrance 0.8s ease forwards';
        
        const icon = card.querySelector('i');
        const title = card.querySelector('h3');
        const text = card.querySelector('p');

        if (icon) icon.style.animation = 'iconSpin 1s ease forwards';
        if (title) title.style.animation = 'fadeInRight 0.8s ease forwards 0.3s';
        if (text) text.style.animation = 'fadeInRight 0.8s ease forwards 0.5s';
    }

    animateTeamMember(member) {
        member.style.animation = 'teamMemberEntrance 0.8s ease forwards';
        
        const img = member.querySelector('img');
        const name = member.querySelector('h3');
        const role = member.querySelector('p');

        if (img) img.style.animation = 'profilePicture 1s ease forwards';
        if (name) name.style.animation = 'fadeInUp 0.8s ease forwards 0.3s';
        if (role) role.style.animation = 'fadeInUp 0.8s ease forwards 0.5s';
    }

    setupHoverEffects() {
        // Cards hover effects
        document.querySelectorAll('.card').forEach(card => {
            card.addEventListener('mouseenter', () => this.handleCardHover(card, true));
            card.addEventListener('mouseleave', () => this.handleCardHover(card, false));
        });

        // Team member hover effects
        document.querySelectorAll('.team-member').forEach(member => {
            member.addEventListener('mouseenter', () => this.handleTeamMemberHover(member, true));
            member.addEventListener('mouseleave', () => this.handleTeamMemberHover(member, false));
        });

        // Social links hover effects
        document.querySelectorAll('.social-links a').forEach(link => {
            link.addEventListener('mouseenter', () => this.handleSocialHover(link, true));
            link.addEventListener('mouseleave', () => this.handleSocialHover(link, false));
        });
    }

    handleCardHover(card, isEntering) {
        const icon = card.querySelector('i');
        if (icon) {
            icon.style.animation = isEntering ? 'iconPop 0.4s ease forwards' : '';
        }
        card.style.transform = isEntering ? 'translateY(-10px) scale(1.02)' : 'translateY(0) scale(1)';
        card.style.transition = 'transform 0.3s ease';
    }

    handleTeamMemberHover(member, isEntering) {
        const img = member.querySelector('img');
        if (img) {
            img.style.transform = isEntering ? 'scale(1.1)' : 'scale(1)';
            img.style.transition = 'transform 0.3s ease';
        }
    }

    handleSocialHover(link, isEntering) {
        const icon = link.querySelector('i');
        if (icon) {
            icon.style.animation = isEntering ? 'socialIconPop 0.3s ease forwards' : '';
        }
    }

    addDynamicStyles() {
        const styleSheet = document.createElement('style');
        styleSheet.textContent = `
            @keyframes fadeInUp {
                from { opacity: 0; transform: translateY(30px); }
                to { opacity: 1; transform: translateY(0); }
            }

            @keyframes fadeInRight {
                from { opacity: 0; transform: translateX(-30px); }
                to { opacity: 1; transform: translateX(0); }
            }

            @keyframes cardEntrance {
                from { opacity: 0; transform: translateY(60px) scale(0.9); }
                to { opacity: 1; transform: translateY(0) scale(1); }
            }

            @keyframes teamMemberEntrance {
                from { opacity: 0; transform: translateY(40px) scale(0.95); }
                to { opacity: 1; transform: translateY(0) scale(1); }
            }

            @keyframes heroTitleAnimation {
                0% { opacity: 0; transform: translateY(-40px); }
                100% { opacity: 1; transform: translateY(0); }
            }

            @keyframes iconSpin {
                from { opacity: 0; transform: rotate(-180deg) scale(0.5); }
                to { opacity: 1; transform: rotate(0) scale(1); }
            }

            @keyframes profilePicture {
                from { opacity: 0; transform: scale(0.5); }
                to { opacity: 1; transform: scale(1); }
            }

            @keyframes iconPop {
                0% { transform: scale(1); }
                50% { transform: scale(1.2); }
                100% { transform: scale(1); }
            }

            @keyframes socialIconPop {
                0% { transform: scale(1); }
                50% { transform: scale(1.3); }
                100% { transform: scale(1); }
            }

            .card, .team-member {
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }

            .card i, .team-member img {
                transition: transform 0.3s ease;
            }
        `;
        document.head.appendChild(styleSheet);
    }
}

// Initialize animations
const aboutAnimations = new AboutPageAnimations();
