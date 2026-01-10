// ===============================
// Authentication Pages JavaScript
// ===============================

document.addEventListener('DOMContentLoaded', function () {
    initPasswordToggle();
    initPasswordStrength();
    initLoginForm();
    initRegisterForm();
});

// ===============================
// Password Toggle Visibility
// ===============================
function initPasswordToggle() {
    const toggleBtns = document.querySelectorAll('.toggle-password');

    toggleBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const input = this.parentElement.querySelector('input');
            const eyeOpen = this.querySelector('.eye-open');
            const eyeClosed = this.querySelector('.eye-closed');

            if (input.type === 'password') {
                input.type = 'text';
                eyeOpen.style.display = 'none';
                eyeClosed.style.display = 'block';
            } else {
                input.type = 'password';
                eyeOpen.style.display = 'block';
                eyeClosed.style.display = 'none';
            }
        });
    });
}

// ===============================
// Password Strength Indicator
// ===============================
function initPasswordStrength() {
    const passwordInput = document.getElementById('password');
    const strengthIndicator = document.getElementById('passwordStrength');

    if (!passwordInput || !strengthIndicator) return;

    passwordInput.addEventListener('input', function () {
        const password = this.value;
        const strength = calculatePasswordStrength(password);

        // Remove existing classes
        strengthIndicator.classList.remove('weak', 'medium', 'strong');

        const strengthText = strengthIndicator.querySelector('.strength-text');

        if (password.length === 0) {
            strengthText.textContent = '';
            return;
        }

        if (strength < 3) {
            strengthIndicator.classList.add('weak');
            strengthText.textContent = 'Yếu';
        } else if (strength < 5) {
            strengthIndicator.classList.add('medium');
            strengthText.textContent = 'Trung bình';
        } else {
            strengthIndicator.classList.add('strong');
            strengthText.textContent = 'Mạnh';
        }
    });
}

function calculatePasswordStrength(password) {
    let strength = 0;

    // Length
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;

    // Contains lowercase
    if (/[a-z]/.test(password)) strength++;

    // Contains uppercase
    if (/[A-Z]/.test(password)) strength++;

    // Contains numbers
    if (/[0-9]/.test(password)) strength++;

    // Contains special characters
    if (/[^a-zA-Z0-9]/.test(password)) strength++;

    return strength;
}

// ===============================
// Login Form
// ===============================
function initLoginForm() {
    const form = document.getElementById('loginForm');

    if (!form) return;

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember').checked;

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalContent = submitBtn.innerHTML;

        // Loading state
        submitBtn.innerHTML = '<span class="loading-spinner"></span> Đang đăng nhập...';
        submitBtn.disabled = true;

        // Demo account credentials
        const demoAccounts = [
            { email: 'admin@nhathongminh.vn', password: 'admin123', name: 'Admin' },
            { email: 'demo@nhathongminh.vn', password: 'demo123', name: 'Demo User' }
        ];

        // Simulate API call
        setTimeout(() => {
            // Check if it's a demo account or allow any login for demo purposes
            const demoAccount = demoAccounts.find(acc => acc.email === email && acc.password === password);
            
            // For demo - allow any login
            showNotification('success', 'Đăng nhập thành công! Đang chuyển hướng...');

            // Store login state
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userName', demoAccount ? demoAccount.name : 'Người dùng');
            
            if (remember) {
                localStorage.setItem('rememberLogin', 'true');
            }

            // Redirect to dashboard after 1.5s
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);

        }, 1500);
    });
}

// ===============================
// Register Form
// ===============================
function initRegisterForm() {
    const form = document.getElementById('registerForm');

    if (!form) return;

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const password = document.getElementById('password').value;
        const userType = document.querySelector('input[name="userType"]:checked').value;
        const terms = document.getElementById('terms').checked;
        const newsletter = document.getElementById('newsletter').checked;

        // Validate terms
        if (!terms) {
            showNotification('error', 'Vui lòng đồng ý với điều khoản dịch vụ');
            return;
        }

        // Validate password strength
        if (password.length < 8) {
            showNotification('error', 'Mật khẩu phải có ít nhất 8 ký tự');
            return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalContent = submitBtn.innerHTML;

        // Loading state
        submitBtn.innerHTML = '<span class="loading-spinner"></span> Đang tạo tài khoản...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            showNotification('success', 'Đăng ký thành công! Vui lòng kiểm tra email để xác thực.');

            // Redirect to login after 2s
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);

        }, 1500);
    });
}

// ===============================
// Notification System
// ===============================
function showNotification(type, message) {
    // Remove existing notifications
    const existing = document.querySelector('.auth-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `auth-notification ${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${type === 'success' ? '✓' : '⚠'}</span>
        <span class="notification-message">${message}</span>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#22c55e' : '#ef4444'};
        color: white;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 14px;
        font-weight: 500;
        box-shadow: 0 10px 40px -10px ${type === 'success' ? 'rgba(34, 197, 94, 0.5)' : 'rgba(239, 68, 68, 0.5)'};
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Auto remove after 5s
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .loading-spinner {
        display: inline-block;
        width: 16px;
        height: 16px;
        border: 2px solid rgba(255,255,255,0.3);
        border-radius: 50%;
        border-top-color: white;
        animation: spin 0.8s linear infinite;
    }
    
    @keyframes spin {
        to {
            transform: rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// ===============================
// Social Login Handlers
// ===============================
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        const provider = this.classList.contains('google') ? 'Google' :
            this.classList.contains('facebook') ? 'Facebook' : 'Zalo';

        showNotification('success', `Đang chuyển hướng đến ${provider}...`);

        // In real implementation, redirect to OAuth provider
        setTimeout(() => {
            // Simulate successful OAuth login
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userName', `${provider} User`);
            showNotification('success', `Đăng nhập với ${provider} thành công!`);
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        }, 2000);
    });
});
