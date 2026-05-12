// Guardian +AI Chat IA - Intelligent Assistant
class GuardianAIChat {
    constructor() {
        this.messages = JSON.parse(localStorage.getItem('guardian_chat_history') || '[]');
        this.isTyping = false;
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadHistory();
        this.greetUser();
    }

    bindEvents() {
        const sendBtn = document.getElementById('sendBtn');
        const input = document.getElementById('chatInput');
        const micBtn = document.getElementById('micBtn');

        sendBtn.addEventListener('click', () => this.sendMessage());
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        micBtn.addEventListener('click', () => this.toggleVoiceInput());

        // History clicks
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('history-item')) {
                const message = e.target.dataset.message;
                document.getElementById('chatInput').value = message;
                this.sendMessage();
            }
        });
    }

    async sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();
        
        if (!message || this.isTyping) return;

        // Add user message
        this.addMessage('user', message);
        input.value = '';

        // Show typing indicator
        this.showTyping();

        // Simulate AI response delay
        await this.simulateTypingDelay();

        // Generate AI response
        const response = await this.generateAIResponse(message);
        this.hideTyping();
        this.addMessage('ai', response);

        // Save to history
        this.saveToHistory(message, response);
    }

    addMessage(sender, text) {
        const messagesContainer = document.querySelector('.chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        messageDiv.innerHTML = this.formatMessage(text, sender);
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    formatMessage(text, sender) {
        if (sender === 'ai') {
            return `
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                    <div style="width: 30px; height: 30px; border-radius: 50%; background: var(--primary-neon); display: flex; align-items: center; justify-content: center; font-size: 0.8rem;">AI</div>
                    <div style="flex: 1;">${this.parseMessage(text)}</div>
                </div>
            `;
        }
        return this.parseMessage(text);
    }

    parseMessage(text) {
        // Convert safety tips to styled list
        return text.replace(/• (.*?)(?=<br>|<div>|$)/g, '<div style="margin: 0.3rem 0; padding-left: 1.5rem; position: relative;">• <span style="color: var(--success-green);">$1</span></div>')
                   .replace(/\n/g, '<br>');
    }

    showTyping() {
        this.isTyping = true;
        const messagesContainer = document.querySelector('.chat-messages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message typing';
        typingDiv.innerHTML = `
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <div style="width: 30px; height: 30px; border-radius: 50%; background: var(--primary-neon); display: flex; align-items: center; justify-content: center; font-size: 0.8rem;">AI</div>
                <div>Guardian AI is thinking...</div>
                <div class="typing-dots">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    hideTyping() {
        this.isTyping = false;
        const typingEl = document.querySelector('.message.typing');
        if (typingEl) typingEl.remove();
    }

    async simulateTypingDelay() {
        return new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    }

    async generateAIResponse(userMessage) {
        // Enhanced AI responses based on context
        const lowerMessage = userMessage.toLowerCase();
        
        // Safety scenarios
        if (lowerMessage.includes('danger') || lowerMessage.includes('threat')) {
            return `🚨 **URGENT SAFETY PROTOCOL ACTIVATED**<br>
            1. Stay calm and assess the situation<br>
            2. Press SOS button immediately<br>
            3. Move to well-lit public area<br>
            4. Your location has been shared<br><br>
            Guardian AI is monitoring your vitals. You're not alone.`;
        }

        if (lowerMessage.includes('night') || lowerMessage.includes('dark')) {
            return `🌙 **NIGHT SAFETY TIPS**<br>
            - Use headphones in awareness mode<br>
            - Enable proximity alerts<br>
            - Share live location with contacts<br>
            - Smartwatch independent mode: ACTIVE<br><br>
            Your safety score: 94%`;
        }

        if (lowerMessage.includes('health') || lowerMessage.includes('heart')) {
            return `❤️ **HEALTH MONITORING**<br>
            - Current heart rate: NORMAL (72bpm)<br>
            - Fall detection: ARMED<br>
            - Medication reminders: 2 active<br><br>
            All health systems operational.`;
        }

        if (lowerMessage.includes('help') || lowerMessage.includes('advice')) {
            return `🛡️ **GUARDIAN AI READY**<br>
            I'm here 24/7 to protect you:<br>
            - Real-time threat detection<br>
            - Emergency SOS activation<br>
            - Health anomaly alerts<br>
            - Trusted contact notifications<br><br>
            What specific situation concerns you?`;
        }

        // General responses
        const responses = [
            `🔍 **ANALYSIS COMPLETE**<br>Your Guardian system is fully operational. Current status:<br>• Sound detection: ACTIVE<br>• Proximity alerts: ARMED<br>• Health monitoring: NORMAL<br><br>Protection score: 97%`,
            `🧠 **AI INSIGHT**<br>Based on your location patterns, I recommend:<br>• Enable evening proximity alerts<br>• Set medication reminder for 8PM<br>• Share live location during commutes<br><br>Stay safe!`,
            `📊 **SYSTEM STATUS**<br>• Smartwatch: 87% battery<br>• Headphones: 92% battery<br>• Phone signal: STRONG<br>• All sensors: OPTIMAL<br><br>Ready to protect you anytime.`
        ];

        return responses[Math.floor(Math.random() * responses.length)];
    }

    greetUser() {
        setTimeout(() => {
            this.addMessage('ai', `👋 **Hello! I'm Guardian AI**<br>Your personal safety companion is online.<br><br>I'm monitoring:<br>• Ambient sounds<br>• Your health metrics<br>• Proximity threats<br>• Emergency readiness<br><br>How can I help protect you today?`);
        }, 500);
    }

    saveToHistory(userMsg, aiMsg) {
        this.messages.unshift({ user: userMsg, ai: aiMsg, timestamp: new Date().toISOString() });
        if (this.messages.length > 10) this.messages = this.messages.slice(0, 10);
        localStorage.setItem('guardian_chat_history', JSON.stringify(this.messages));
        this.updateHistoryUI();
    }

    loadHistory() {
        this.updateHistoryUI();
    }

    updateHistoryUI() {
        const historyContainer = document.querySelector('.chat-history');
        if (!historyContainer) return;

        historyContainer.innerHTML = `
            <div style="font-weight: 600; color: var(--primary-neon); margin-bottom: 1rem; font-size: 0.9rem;">Recent Chats</div>
            ${this.messages.slice(0, 5).map(msg => `
                <div class="history-item" data-message="${msg.user}">${msg.user.substring(0, 30)}${msg.user.length > 30 ? '...' : ''}</div>
            `).join('')}
        `;
    }

    toggleVoiceInput() {
        window.guardianAI.showNotification('Voice Input', 'Voice recognition activated (demo)', 'info');
        // Simulate voice input
        const voiceMessages = ['Is it safe to walk home tonight?', 'My heart rate seems high', 'What should I do if I feel threatened?'];
        document.getElementById('chatInput').value = voiceMessages[Math.floor(Math.random() * voiceMessages.length)];
        this.sendMessage();
    }
}