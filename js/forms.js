// Registration Modal HTML
const registrationModalHTML = `
<div id="registrationModal" class="modal" style="display: none; position: fixed; z-index: 10000; left: 0; top: 0; width: 100%; height: 100%; overflow: auto; background-color: rgba(0,0,0,0.6);">
    <div class="modal-content" style="background-color: #fefefe; margin: 5% auto; padding: 0; border: none; border-radius: 10px; width: 90%; max-width: 500px; box-shadow: 0 4px 20px rgba(0,0,0,0.3);">
        <div class="modal-header" style="padding: 20px; background: #f15d44; color: white; border-radius: 10px 10px 0 0;">
            <span class="close" style="color: white; float: right; font-size: 35px; font-weight: bold; cursor: pointer; line-height: 20px;">&times;</span>
            <h2 style="margin: 0; font-size: 24px;">Join GymLife Today!</h2>
        </div>
        <div class="modal-body" style="padding: 30px;">
            <form id="registrationForm">
                <div style="margin-bottom: 20px;">
                    <input type="text" id="reg_fullName" name="fullName" placeholder="Full Name" required
                        style="width: 100%; padding: 12px; border: 1px solid #e1e1e1; border-radius: 5px; font-size: 14px;">
                </div>
                <div style="margin-bottom: 20px;">
                    <input type="email" id="reg_email" name="email" placeholder="Email" required
                        style="width: 100%; padding: 12px; border: 1px solid #e1e1e1; border-radius: 5px; font-size: 14px;">
                </div>
                <div style="margin-bottom: 20px;">
                    <input type="tel" id="reg_phone" name="phone" placeholder="Phone Number" required
                        style="width: 100%; padding: 12px; border: 1px solid #e1e1e1; border-radius: 5px; font-size: 14px;">
                </div>
                <div style="margin-bottom: 20px;">
                    <select id="reg_membershipPlan" name="membershipPlan" required
                        style="width: 100%; padding: 12px; border: 1px solid #e1e1e1; border-radius: 5px; font-size: 14px; color: #6f6f6f;">
                        <option value="">Select Membership Plan</option>
                        <option value="Class drop-in">Class drop-in - $39.0</option>
                        <option value="6 Month unlimited">6 Month unlimited - $59.0</option>
                        <option value="12 Month unlimited">12 Month unlimited - $99.0</option>
                    </select>
                </div>
                <div style="margin-bottom: 20px;">
                    <input type="password" id="reg_password" name="password" placeholder="Password (min 6 characters)" required minlength="6"
                        style="width: 100%; padding: 12px; border: 1px solid #e1e1e1; border-radius: 5px; font-size: 14px;">
                </div>
                <div style="margin-bottom: 20px;">
                    <input type="password" id="reg_confirmPassword" name="confirmPassword" placeholder="Confirm Password" required minlength="6"
                        style="width: 100%; padding: 12px; border: 1px solid #e1e1e1; border-radius: 5px; font-size: 14px;">
                </div>
                <button type="submit" class="primary-btn"
                    style="width: 100%; padding: 15px; background: #f15d44; color: white; border: none; border-radius: 5px; font-size: 16px; font-weight: bold; cursor: pointer;">
                    Enroll Now
                </button>
            </form>
            <div style="margin-top: 20px; text-align: center;">
                <p style="color: #6f6f6f; font-size: 14px;">Already a member? <a href="#" id="showLoginLink" style="color: #f15d44; font-weight: bold;">Login here</a></p>
            </div>
        </div>
    </div>
</div>
`;

// Login Modal HTML
const loginModalHTML = `
<div id="loginModal" class="modal" style="display: none; position: fixed; z-index: 10000; left: 0; top: 0; width: 100%; height: 100%; overflow: auto; background-color: rgba(0,0,0,0.6);">
    <div class="modal-content" style="background-color: #fefefe; margin: 10% auto; padding: 0; border: none; border-radius: 10px; width: 90%; max-width: 400px; box-shadow: 0 4px 20px rgba(0,0,0,0.3);">
        <div class="modal-header" style="padding: 20px; background: #f15d44; color: white; border-radius: 10px 10px 0 0;">
            <span class="close-login" style="color: white; float: right; font-size: 35px; font-weight: bold; cursor: pointer; line-height: 20px;">&times;</span>
            <h2 style="margin: 0; font-size: 24px;">Login to GymLife</h2>
        </div>
        <div class="modal-body" style="padding: 30px;">
            <form id="loginForm">
                <div style="margin-bottom: 20px;">
                    <input type="email" id="login_email" name="email" placeholder="Email" required
                        style="width: 100%; padding: 12px; border: 1px solid #e1e1e1; border-radius: 5px; font-size: 14px;">
                </div>
                <div style="margin-bottom: 20px;">
                    <input type="password" id="login_password" name="password" placeholder="Password" required
                        style="width: 100%; padding: 12px; border: 1px solid #e1e1e1; border-radius: 5px; font-size: 14px;">
                </div>
                <button type="submit" class="primary-btn"
                    style="width: 100%; padding: 15px; background: #f15d44; color: white; border: none; border-radius: 5px; font-size: 16px; font-weight: bold; cursor: pointer;">
                    Login
                </button>
            </form>
            <div style="margin-top: 20px; text-align: center;">
                <p style="color: #6f6f6f; font-size: 14px;">Don't have an account? <a href="#" id="showRegisterLink" style="color: #f15d44; font-weight: bold;">Sign up here</a></p>
            </div>
        </div>
    </div>
</div>
`;

// Initialize modals when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add modals to body
    document.body.insertAdjacentHTML('beforeend', registrationModalHTML);
    document.body.insertAdjacentHTML('beforeend', loginModalHTML);

    const regModal = document.getElementById('registrationModal');
    const loginModal = document.getElementById('loginModal');
    const regCloseBtn = document.querySelector('.close');
    const loginCloseBtn = document.querySelector('.close-login');

    // Open registration modal for all "Enroll now" and "Appointment" buttons
    const enrollButtons = document.querySelectorAll('.pricing-btn, .btn-normal, a[href="#"]');
    enrollButtons.forEach(button => {
        const buttonText = button.textContent.toLowerCase();
        if (buttonText.includes('enroll') || buttonText.includes('appointment')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();

                // Set membership plan if clicking from pricing section
                const planElement = this.closest('.ps-item');
                if (planElement) {
                    const planTitle = planElement.querySelector('h3');
                    if (planTitle) {
                        const planSelect = document.getElementById('reg_membershipPlan');
                        planSelect.value = planTitle.textContent.trim();
                    }
                }

                regModal.style.display = 'block';
            });
        }
    });

    // Open login modal for login links
    const loginLinks = document.querySelectorAll('a[href*="login"], a[href*="account"]');
    loginLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const linkText = this.textContent.toLowerCase();
            if (linkText.includes('login') || linkText.includes('account')) {
                e.preventDefault();
                loginModal.style.display = 'block';
            }
        });
    });

    // Switch between modals
    document.getElementById('showLoginLink').addEventListener('click', function(e) {
        e.preventDefault();
        regModal.style.display = 'none';
        loginModal.style.display = 'block';
    });

    document.getElementById('showRegisterLink').addEventListener('click', function(e) {
        e.preventDefault();
        loginModal.style.display = 'none';
        regModal.style.display = 'block';
    });

    // Close modals
    regCloseBtn.addEventListener('click', function() {
        regModal.style.display = 'none';
    });

    loginCloseBtn.addEventListener('click', function() {
        loginModal.style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target == regModal) {
            regModal.style.display = 'none';
        }
        if (e.target == loginModal) {
            loginModal.style.display = 'none';
        }
    });

    // Registration Form Handler
    document.getElementById('registrationForm').addEventListener('submit', async function(e) {
        e.preventDefault();

        const password = document.getElementById('reg_password').value;
        const confirmPassword = document.getElementById('reg_confirmPassword').value;

        if (password !== confirmPassword) {
            showMessage('Passwords do not match!', 'error');
            return;
        }

        const formData = {
            fullName: document.getElementById('reg_fullName').value,
            email: document.getElementById('reg_email').value,
            phone: document.getElementById('reg_phone').value,
            membershipPlan: document.getElementById('reg_membershipPlan').value,
            password: password
        };

        const result = await submitRegistration(formData);

        if (result.success) {
            // Clear form and close modal
            this.reset();
            regModal.style.display = 'none';

            // Show success message with details
            setTimeout(() => {
                showMessage(`Welcome ${result.data.fullName}! Your ${result.data.membershipPlan} membership is ready.`, 'success');
            }, 500);
        }
    });

    // Login Form Handler
    document.getElementById('loginForm').addEventListener('submit', async function(e) {
        e.preventDefault();

        const formData = {
            email: document.getElementById('login_email').value,
            password: document.getElementById('login_password').value
        };

        const result = await submitLogin(formData);

        if (result.success) {
            // Clear form and close modal
            this.reset();
            loginModal.style.display = 'none';

            // Redirect or update UI
            setTimeout(() => {
                location.reload();
            }, 1500);
        }
    });

    // Update UI if user is logged in
    if (isLoggedIn()) {
        const user = getLoggedInUser();

        // Update login/account links
        const loginLinks = document.querySelectorAll('a[href*="login"], a[href*="account"]');
        loginLinks.forEach(link => {
            const linkText = link.textContent.toLowerCase();
            if (linkText.includes('login')) {
                link.textContent = user.fullName;
                link.style.color = '#f15d44';
                link.style.fontWeight = 'bold';
            }
        });

        // Add logout functionality
        const logoutLink = document.createElement('a');
        logoutLink.href = '#';
        logoutLink.textContent = 'Logout';
        logoutLink.style.marginLeft = '15px';
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                logout();
            }
        });

        // Add logout link to support section
        const supportLinks = document.querySelectorAll('.fs-widget ul');
        if (supportLinks.length > 1) {
            const logoutLi = document.createElement('li');
            logoutLi.appendChild(logoutLink);
            supportLinks[1].appendChild(logoutLi);
        }
    }
});
