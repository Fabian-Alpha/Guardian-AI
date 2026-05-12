// Guardian +AI Authentication System
class AuthManager {
    constructor() {
        this.init();
    }

    init() {
        this.checkAuth();
        this.initLoginForm();
        this.initRegisterForm();
    }

    // Check if user is authenticated
    checkAuth() {
        const user = this.getCurrentUser();
        if (user && window.location.pathname.includes('login.html')) {
            window.location.href = 'dashboard.html';
        } else if (!user && window.location.pathname.includes('dashboard.html')) {
            window.location.href = 'login.html';
        }
    }

    // Login functionality
    initLoginForm() {
        const form = document.getElementById('loginForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const remember = document.getElementById('rememberMe').checked;

            if (this.login(email, password, remember)) {
                window.guardianAI.showNotification(
                    'Welcome Back!',
                    'Access granted to Guardian +AI',
                    'success'
                );
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                window.guardianAI.showNotification(
                    'Authentication Failed',
                    'Invalid credentials. Please try again.',
                    'error'
                );
            }
        });
    }

    // Register functionality
    initRegisterForm() {
        const form = document.getElementById('registerForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const userData = {
                username: document.getElementById('regUsername').value,
                email: document.getElementById('regEmail').value,
                password: document.getElementById('regPassword').value,
                medicalCondition: document.getElementById('medicalCondition').value,
                emergencyContact: document.getElementById('emergencyContact').value
            };

            if (this.register(userData)) {
                window.guardianAI.showNotification(
                    'Account Created!',
                    'Welcome to Guardian +AI. Please login.',
                    'success'
                );
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
            }
        });
    }

    // Login method
    login(email, password, remember = false) {
        const users = JSON.parse(localStorage.getItem('guardian_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem('guardian_current_user', JSON.stringify(user));
            if (remember) {
                localStorage.setItem('guardian_remembered_user', JSON.stringify(user));
            }
            return true;
        }
        return false;
    }

    // Register method
    register(userData) {
        const users = JSON.parse(localStorage.getItem('guardian_users') || '[]');
        
        // Check if user exists
        if (users.find(u => u.email === userData.email)) {
            window.guardianAI.showNotification('Error', 'Email already registered', 'error');
            return false;
        }

        // Password strength check
        if (!this.checkPasswordStrength(userData.password)) {
            window.guardianAI.showNotification('Weak Password', 'Password must be at least 8 characters with uppercase, lowercase, and number', 'error');
            return false;
        }

        users.push(userData);
        localStorage.setItem('guardian_users', JSON.stringify(users));
        return true;
    }

    checkPasswordStrength(password) {
        return password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password) && /\d/.test(password);
    }

    // Get current user
    getCurrentUser() {
        return JSON.parse(localStorage.getItem('guardian_current_user') || 'null');
    }

    // Logout
    logout() {
        localStorage.removeItem('guardian_current_user');
        window.location.href = 'login.html';
    }

    // Get user profile data
    getUserProfile() {
        const user = this.getCurrentUser();
        return user || {};
    }
}

// Initialize auth system
document.addEventListener('DOMContentLoaded', () => {
    window.authManager = new AuthManager();
});