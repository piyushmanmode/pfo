// Admin Authentication JavaScript

// Demo credentials
const ADMIN_CREDENTIALS = {
    username: 'mp28zj7920',
    password: 'admin@123'
};

// Initialize authentication
document.addEventListener('DOMContentLoaded', function() {
    // Check if already logged in
    if (isLoggedIn()) {
        window.location.href = 'dashboard.html';
        return;
    }
    
    // Setup login form
    setupLoginForm();
});

// Setup login form event listeners
function setupLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
}

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Validate credentials
    if (validateCredentials(username, password)) {
        // Set login session
        setLoginSession(remember);
        
        // Show success and redirect
        showLoginSuccess();
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } else {
        // Show error
        showLoginError();
    }
}

// Validate user credentials
function validateCredentials(username, password) {
    return username === ADMIN_CREDENTIALS.username && 
           password === ADMIN_CREDENTIALS.password;
}

// Set login session
function setLoginSession(remember) {
    const sessionData = {
        isLoggedIn: true,
        loginTime: new Date().getTime(),
        username: ADMIN_CREDENTIALS.username
    };
    
    if (remember) {
        localStorage.setItem('adminSession', JSON.stringify(sessionData));
    } else {
        sessionStorage.setItem('adminSession', JSON.stringify(sessionData));
    }
}

// Check if user is logged in
function isLoggedIn() {
    const localSession = localStorage.getItem('adminSession');
    const sessionSession = sessionStorage.getItem('adminSession');
    
    if (localSession || sessionSession) {
        try {
            const session = JSON.parse(localSession || sessionSession);
            
            // Check if session is valid (not expired)
            const currentTime = new Date().getTime();
            const sessionTime = session.loginTime;
            const sessionDuration = 24 * 60 * 60 * 1000; // 24 hours
            
            if (currentTime - sessionTime < sessionDuration) {
                return true;
            } else {
                // Session expired, clear it
                clearSession();
                return false;
            }
        } catch (error) {
            clearSession();
            return false;
        }
    }
    
    return false;
}

// Clear login session
function clearSession() {
    localStorage.removeItem('adminSession');
    sessionStorage.removeItem('adminSession');
}

// Show login success message
function showLoginSuccess() {
    showNotification('Login successful! Redirecting...', 'success');
}

// Show login error
function showLoginError() {
    const alertModal = document.getElementById('alertModal');
    if (alertModal) {
        alertModal.classList.add('active');
    }
}

// Close alert modal
function closeAlert() {
    const alertModal = document.getElementById('alertModal');
    if (alertModal) {
        alertModal.classList.remove('active');
    }
}

// Toggle password visibility
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleButton = document.querySelector('.toggle-password i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleButton.className = 'fas fa-eye-slash';
    } else {
        passwordInput.type = 'password';
        toggleButton.className = 'fas fa-eye';
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Logout function
function logout() {
    clearSession();
    window.location.href = 'login.html';
}

// Protect admin pages
function requireAuth() {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Auto-logout on session expiry
function setupAutoLogout() {
    setInterval(() => {
        if (!isLoggedIn()) {
            logout();
        }
    }, 60000); // Check every minute
}

// Initialize auto-logout for dashboard pages
if (window.location.pathname.includes('dashboard.html')) {
    setupAutoLogout();
}
