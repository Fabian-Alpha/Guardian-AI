// Guardian +AI Utilities
class GuardianUtils {
    static initGlobalFeatures() {
        this.initThemeSync();
        this.initNotificationSounds();
    }

    static initThemeSync() {
        // Sync theme across all pages
        const savedTheme = localStorage.getItem('guardian-theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    static initNotificationSounds() {
        // Simulate notification sounds (visual feedback)
        document.addEventListener('click', (e) => {
            if (e.target.closest('.neon-btn') || e.target.closest('.chat-btn')) {
                // Vibration API for mobile
                if (navigator.vibrate) {
                    navigator.vibrate(50);
                }
            }
        });
    }

    static playSound(type = 'click') {
        // AudioContext for futuristic sounds
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        if (type === 'notification') {
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
        }
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
    }
}

// Initialize global utils
document.addEventListener('DOMContentLoaded', () => {
    GuardianUtils.initGlobalFeatures();
});