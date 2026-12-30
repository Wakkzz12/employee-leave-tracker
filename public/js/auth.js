// auth.js - Authentication Module

/**
 * Initialize authentication event listeners
 */
function initAuth() {
    // Show register form
    document.getElementById('showRegister').addEventListener('click', showRegisterForm);
    
    // Show login form
    document.getElementById('showLogin').addEventListener('click', showLoginForm);
    
    // Handle registration
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    
    // Handle login
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // Handle logout
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);

    // Initialize password visibility toggle
    initPasswordToggle('toggleLoginPassword', 'loginPassword');
    initPasswordToggle('toggleRegisterPassword', 'registerPassword');
    initPasswordToggle('toggleRegisterPasswordConfirm', 'registerPasswordConfirm');

}

/**
 * Show register form
 */
function showRegisterForm() {
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('registerScreen').classList.remove('hidden');
}

/**
 * Show login form
 */
function showLoginForm() {
    document.getElementById('registerScreen').classList.add('hidden');
    document.getElementById('loginScreen').classList.remove('hidden');
}

/**
 * Handle user registration
 */
async function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const passwordConfirm = document.getElementById('registerPasswordConfirm').value;

    // Client-side validation
    if (!isValidEmailDomain(email)) {
        showError('registerError', `Email must be from ${CONFIG.ALLOWED_EMAIL_DOMAIN} domain`);
        return;
    }

    if (password !== passwordConfirm) {
        showError('registerError', 'Passwords do not match');
        return;
    }

    if (password.length < 8) {
        showError('registerError', 'Password must be at least 8 characters');
        return;
    }

    // API call
    const result = await AuthAPI.register(name, email, password, passwordConfirm);

    if (result.success) {
        showSuccess('registerSuccess', 'Registration successful! Please login.');
        document.getElementById('registerForm').reset();
        setTimeout(() => {
            showLoginForm();
        }, 2000);
    } else {
        const message = result.error?.message || 'Registration failed';
        showError('registerError', message);
    }
}

/**
 * Handle user login
 */
async function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
        showError('loginError', 'Please enter email and password');
        return;
    }

    try {
        await getCsrfToken();
        const result = await AuthAPI.login(email, password);

        if (result.success) {
            // Reload to get a fresh CSRF token; checkAuth() then opens the dashboard
            location.reload();
            return;
        }

        const message = result.error?.message || 'Login failed. Please check your credentials.';
        showError('loginError', message);
    } catch (error) {
        console.error('Login error:', error);
        showError('loginError', 'An error occurred. Please try again.');
    }
}

/**
 * Handle user logout
 */
async function handleLogout() {
    if (!confirm('Are you sure you want to logout?')) {
        return;
    }

    const result = await AuthAPI.logout();

    // 401 means already logged out, so that's fine
    if (!result.success && result.status !== 401) {
        console.error('Logout failed:', result);
        alert(`Logout failed (status ${result.status}). Refresh the page and try again.`);
        return;
    }

    location.reload();
}

/**
 * Check authentication on page load
 */
async function checkAuth() {
    try {
        const result = await AuthAPI.checkAuth();

        // handleLogin checks data.authenticated, so support that shape and a plain user object
        const data = result.data;
        const user = data?.user ?? (data?.id ? data : null);
        const isAuthenticated = result.success && (data?.authenticated ?? !!user);

        if (isAuthenticated && user) {
            state.user = user;

            document.getElementById('userName').textContent = user.name;
            document.getElementById('userAvatar').textContent = getInitials(user.name);

            document.getElementById('loginScreen').classList.add('hidden');
            document.getElementById('dashboardContainer').classList.add('active');
            loadDashboard();
            return;
        }
    } catch (error) {
        console.error('Session restore failed:', error);
    }

    // Not logged in: make sure the login screen is what shows
    document.getElementById('dashboardContainer').classList.remove('active');
    document.getElementById('loginScreen').classList.remove('hidden');
}

function initPasswordToggle(toggleId, inputId) {
    const toggle = document.getElementById(toggleId);
    const input = document.getElementById(inputId);

    if (!toggle || !input) return;

    toggle.addEventListener('click', () => {
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';

        toggle.classList.toggle('bi-eye');
        toggle.classList.toggle('bi-eye-slash');
    });
}


// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initAuth,
        handleRegister,
        handleLogin,
        handleLogout,
        checkAuth
    };
}