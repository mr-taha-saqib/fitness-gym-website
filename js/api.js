// API Configuration
const API_BASE_URL = 'http://localhost:3000/api';

// Utility function to show messages
function showMessage(message, type = 'success') {
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 5px;
        color: white;
        font-weight: bold;
        z-index: 10000;
        animation: slideIn 0.3s ease-in-out;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    `;

    if (type === 'success') {
        messageDiv.style.backgroundColor = '#f15d44';
    } else if (type === 'error') {
        messageDiv.style.backgroundColor = '#dc3545';
    } else {
        messageDiv.style.backgroundColor = '#ffc107';
    }

    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);

    // Remove message after 5 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => {
            document.body.removeChild(messageDiv);
        }, 300);
    }, 5000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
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
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Contact Form Submission
async function submitContactForm(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/contact`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (data.success) {
            showMessage(data.message, 'success');
            return { success: true, data: data.data };
        } else {
            showMessage(data.error || 'Failed to submit form', 'error');
            return { success: false, error: data.error };
        }
    } catch (error) {
        console.error('Contact form error:', error);
        showMessage('Network error. Please check if the server is running.', 'error');
        return { success: false, error: error.message };
    }
}

// BMI Calculator Submission
async function calculateBMI(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/bmi/calculate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (data.success) {
            return { success: true, data: data.data };
        } else {
            showMessage(data.error || 'Failed to calculate BMI', 'error');
            return { success: false, error: data.error };
        }
    } catch (error) {
        console.error('BMI calculation error:', error);
        showMessage('Network error. Please check if the server is running.', 'error');
        return { success: false, error: error.message };
    }
}

// Registration Form Submission
async function submitRegistration(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/registration`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (data.success) {
            showMessage(data.message, 'success');
            return { success: true, data: data.data };
        } else {
            showMessage(data.error || 'Registration failed', 'error');
            return { success: false, error: data.error };
        }
    } catch (error) {
        console.error('Registration error:', error);
        showMessage('Network error. Please check if the server is running.', 'error');
        return { success: false, error: error.message };
    }
}

// Login Submission
async function submitLogin(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/registration/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (data.success) {
            showMessage(data.message, 'success');
            // Store user data in localStorage
            localStorage.setItem('gymlife_user', JSON.stringify(data.data));
            return { success: true, data: data.data };
        } else {
            showMessage(data.error || 'Login failed', 'error');
            return { success: false, error: data.error };
        }
    } catch (error) {
        console.error('Login error:', error);
        showMessage('Network error. Please check if the server is running.', 'error');
        return { success: false, error: error.message };
    }
}

// Check if user is logged in
function isLoggedIn() {
    const user = localStorage.getItem('gymlife_user');
    return user !== null;
}

// Get logged in user
function getLoggedInUser() {
    const user = localStorage.getItem('gymlife_user');
    return user ? JSON.parse(user) : null;
}

// Logout user
function logout() {
    localStorage.removeItem('gymlife_user');
    showMessage('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}
