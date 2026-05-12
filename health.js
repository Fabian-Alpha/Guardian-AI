// Guardian +AI Health Monitoring
class HealthMonitor {
    constructor() {
        this.heartRate = 72;
        this.init();
    }

    init() {
        this.startHeartRateMonitor();
        this.simulateFallDetection();
        this.updateMedicalProfile();
    }

    startHeartRateMonitor() {
        setInterval(() => {
            this.heartRate = Math.max(60, Math.min(110, this.heartRate + (Math.random() - 0.5) * 3));
            const heartRateEl = document.querySelector('.heart-rate-value');
            const statusEl = document.querySelector('.health-status');
            
            if (heartRateEl) {
                heartRateEl.textContent = Math.round(this.heartRate);
            }
            
            if (statusEl) {
                if (this.heartRate > 100) {
                    statusEl.textContent = 'Elevated';
                    statusEl.className = 'health-status elevated';
                } else if (this.heartRate < 60) {
                    statusEl.textContent = 'Low';
                    statusEl.className = 'health-status low';
                } else {
                    statusEl.textContent = 'Normal';
                    statusEl.className = 'health-status normal';
                }
            }
        }, 1500);
    }

    simulateFallDetection() {
        const fallIndicator = document.getElementById('fallIndicator');
        if (!fallIndicator) return;

        setInterval(() => {
            if (Math.random() < 0.05) { // 5% chance
                fallIndicator.classList.add('detected');
                window.guardianAI.showNotification(
                    '🚨 FALL DETECTED',
                    'Emergency alert sent to contacts',
                    'danger'
                );
                setTimeout(() => {
                    fallIndicator.classList.remove('detected');
                }, 5000);
            }
        }, 30000);
    }

    updateMedicalProfile() {
        const user = window.authManager.getUserProfile();
        const profileEl = document.getElementById('medicalProfile');
        if (profileEl && user.medicalCondition) {
            profileEl.innerHTML = `
                <h4>Medical Profile</h4>
                <p><strong>Condition:</strong> ${user.medicalCondition}</p>
                <p><strong>Emergency Contact:</strong> ${user.emergencyContact || 'Not set'}</p>
            `;
        }
    }
}

// Initialize health monitor
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('health.html')) {
        window.healthMonitor = new HealthMonitor();
    }
});