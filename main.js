// Guardian +AI - Main Application Controller
class GuardianAI {
    constructor() {
        this.init();
    }

    init() {
        this.loadTheme();
        this.initParticles();
        this.initLoader();
        this.initNavigation();
        this.initPageTransitions();
        this.startRealtimeUpdates();
        this.initMobileMenu();
    }

    // Loading Screen
    initLoader() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('loader').style.opacity = '0';
                setTimeout(() => {
                    document.getElementById('loader').style.display = 'none';
                }, 500);
            }, 3000);
        });
    }

    // Animated Background Particles
    initParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;

        function createParticle() {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const size = Math.random() * 4 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            particle.style.animationDelay = Math.random() * 5 + 's';
            
            particlesContainer.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 20000);
        }

        setInterval(createParticle, 300);
    }

    // Theme System
    loadTheme() {
        const savedTheme = localStorage.getItem('guardian-theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('guardian-theme', newTheme);
    }

    // Navigation
    initNavigation() {
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

    initMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');

        if (hamburger && navLinks) {
            hamburger.addEventListener('click', () => {
                navLinks.classList.toggle('active');
            });
        }
    }

    // Page Transitions
    initPageTransitions() {
        const links = document.querySelectorAll('a[href]:not([href^="#"])');
        const transition = document.querySelector('.page-transition');

        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                
                if (href && href !== '#') {
                    transition.classList.add('active');
                    setTimeout(() => {
                        window.location.href = href;
                    }, 400);
                }
            });
        });
    }

    // Realtime Updates
    startRealtimeUpdates() {
        // Update time
        this.updateTime();
        setInterval(() => this.updateTime(), 1000);

        // Simulate device status
        setInterval(() => this.updateDeviceStatus(), 5000);
        
        // Simulate health data
        setInterval(() => this.updateHealthData(), 2000);
    }

    updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        const dateString = now.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        document.querySelectorAll('.current-time').forEach(el => {
            el.textContent = timeString;
        });

        document.querySelectorAll('.current-date').forEach(el => {
            el.textContent = dateString;
        });
    }

    updateDeviceStatus() {
        document.querySelectorAll('.status-indicator').forEach(indicator => {
            if (Math.random() > 0.1) {
                indicator.className = 'status-indicator status-online';
            } else {
                indicator.className = 'status-indicator status-offline';
            }
        });
    }

    updateHealthData() {
        const heartRate = document.querySelector('.heart-rate-value');
        if (heartRate) {
            const current = parseInt(heartRate.textContent) || 72;
            const newRate = Math.max(60, Math.min(100, current + (Math.random() - 0.5) * 4));
            heartRate.textContent = Math.round(newRate);
        }
    }

    // Notification System
    showNotification(title, message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <strong>${title}</strong>
                <p>${message}</p>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 4000);
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    window.guardianAI = new GuardianAI();
});