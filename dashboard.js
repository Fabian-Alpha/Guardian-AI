// Guardian +AI Dashboard Controller
class DashboardController {
    constructor() {
        this.init();
    }

    init() {
        this.loadUserData();
        this.initSidebar();
        this.startDashboardAnimations();
        this.initAIAssistant();
        this.simulateAlerts();
    }

    loadUserData() {
        const user = window.authManager.getUserProfile();
        const welcomeEl = document.getElementById('userWelcome');
        if (welcomeEl && user.username) {
            welcomeEl.textContent = `Welcome back, ${user.username}!`;
        }
    }

    initSidebar() {
        const sidebarToggle = document.getElementById('sidebarToggle');
        const sidebar = document.querySelector('.sidebar');
        const mainContent = document.querySelector('.main-content');

        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => {
                sidebar.classList.toggle('collapsed');
                mainContent.classList.toggle('expanded');
            });
        }

        // Navigation links
        document.querySelectorAll('.sidebar-nav a').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href && href !== '#') {
                    e.preventDefault();
                    document.querySelector('.page-transition').classList.add('active');
                    setTimeout(() => {
                        window.location.href = href;
                    }, 400);
                }
            });
        });
    }

    startDashboardAnimations() {
        // Protection score animation
        this.animateProtectionScore();
        
        // Daily stats
        this.updateDailyStats();
        setInterval(() => this.updateDailyStats(), 10000);
    }

    animateProtectionScore() {
        const scoreEl = document.getElementById('protectionScore');
        if (!scoreEl) return;

        let score = 0;
        const target = 94;
        const increment = target / 100;

        const timer = setInterval(() => {
            score += increment;
            scoreEl.textContent = Math.floor(score);
            
            if (score >= target) {
                scoreEl.textContent = target;
                clearInterval(timer);
            }
        }, 30);
    }

    updateDailyStats() {
        const stats = [
            { selector: '.steps-count', value: Math.floor(Math.random() * 5000 + 8000) },
            { selector: '.calories-count', value: Math.floor(Math.random() * 500 + 1500) },
            { selector: '.alerts-count', value: Math.floor(Math.random() * 3 + 1) }
        ];

        stats.forEach(stat => {
            const el = document.querySelector(stat.selector);
            if (el) el.textContent = stat.value;
        });
    }

    initAIAssistant() {
        const assistantBtn = document.getElementById('aiAssistantToggle');
        const assistantPanel = document.getElementById('aiAssistantPanel');

        if (assistantBtn && assistantPanel) {
            assistantBtn.addEventListener('click', () => {
                assistantPanel.classList.toggle('active');
            });
        }
    }

    simulateAlerts() {
        const alertTypes = [
            { type: 'success', title: 'Safe Zone', message: 'You are in a safe area' },
            { type: 'warning', title: 'Proximity Alert', message: 'Unfamiliar person detected nearby' },
            { type: 'info', title: 'Health Update', message: 'Heart rate normal' }
        ];

        setInterval(() => {
            const alert = alertTypes[Math.floor(Math.random() * alertTypes.length)];
            window.guardianAI.showNotification(alert.title, alert.message, alert.type);
        }, 15000);
    }
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('dashboard.html')) {
        window.dashboardController = new DashboardController();
    }
});