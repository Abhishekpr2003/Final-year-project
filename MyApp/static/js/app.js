document.addEventListener('DOMContentLoaded', function() {
    const signupUsername = document.getElementById('signup-username');
    const email = document.getElementById('email');
    const signupPassword = document.getElementById('signup-password');
    const confirmPassword = document.getElementById('confirm-password');
    const signupButton = document.querySelector('.form-box.register button');


    // Signup Username Validation
    signupUsername.addEventListener('blur', async function() {
        const usernameValid = await validateSignupUsername();
        email.disabled = !usernameValid;
    });

    // Email Validation
    email.addEventListener('blur', async function() {
        const emailValid = await validateEmail();
        if (emailValid) {
            // Enable password fields if email is valid
            signupPassword.disabled = false;
            confirmPassword.disabled = false;
        }
    });

    // Signup Password Validation
    signupPassword.addEventListener('blur', function() {
        if (!validatePassword(signupPassword.value)) {
            showModal("Password must be 6-12 characters, include at least one uppercase letter and one special character.");
            confirmPassword.disabled = true; // Disable confirm password if validation fails
        } else {
            confirmPassword.disabled = false; // Enable confirm password if valid
        }
    });

    // Confirm Password Validation
    confirmPassword.addEventListener('blur', function() {
        if (signupPassword.value !== confirmPassword.value) {
            showModal("Passwords do not match.");
            signupButton.disabled = true;
        } else {
            signupButton.disabled = false;
        }
    });

    // Signup Button Click Event
    signupButton.addEventListener('click', async function(event) {
        event.preventDefault();

        const usernameValid = await validateSignupUsername();
        if (!usernameValid) return;

        const emailValid = await validateEmail();
        if (!emailValid) return;

        if (!validatePassword(signupPassword.value)) {
            showModal("Invalid password.");
            return;
        }

        if (signupPassword.value !== confirmPassword.value) {
            showModal("Passwords do not match.");
            return;
        }

        event.target.closest('form').submit();
    });

    // Username Validation Function
    async function validateSignupUsername() {
        const username = signupUsername.value;

        if (username.length < 3) {
            showModal("Username must be a minimum of 3 characters.");
            return false;
        }

        if (/\d/.test(username) || /\s/.test(username)) {
            showModal("Username should only contain characters. Do not use space or numbers.");
            return false;
        }

        const response = await fetch(`/check_username/?username=${encodeURIComponent(username)}`);
        const data = await response.json();
        if (data.exists) {
            showModal("The username is already in use. Try with a different name.");
            return false;
        }

        email.disabled = false;
        return true;
    }

    // Email Validation Function
    async function validateEmail() {
        const emailValue = email.value;

        if (emailValue === '') {
            showModal("Email cannot be empty.");
            return false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailValue)) {
            showModal("Enter a valid email ID.");
            return false;
        }

        const response = await fetch(`/check_email/?email=${encodeURIComponent(emailValue)}`);
        const data = await response.json();
        if (data.exists) {
            showModal("The email is already registered. Please log in with your credentials.");
            return false;
        }

        return true;
    }

    // Password Validation Function
    function validatePassword(password) {
        const passwordPattern = /^(?=.*[A-Z])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,12}$/;
        return passwordPattern.test(password);
    }

    // Modal Functions
    function showModal(message) {
        document.getElementById('modalMessage').innerText = message;
        document.getElementById('messageModal').style.display = 'flex';
    }

    function closeModal() {
        document.getElementById('messageModal').style.display = 'none';
    }

    const closeModalButton = document.querySelector('.close');
    if (closeModalButton) {
        closeModalButton.addEventListener('click', closeModal);
    }
});
