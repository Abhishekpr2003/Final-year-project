function moveFocus(current, direction) {
    const boxes = document.querySelectorAll('.otp-box');
    if (direction === 'next') {
        if (current.value.length === 1 && current.nextElementSibling) {
            current.nextElementSibling.focus();
        }
    } else if (direction === 'prev') { // Fixed typo from ' next' to 'prev'
        if (current.value.length === 1 && current.previousElementSibling) {
            current.previousElementSibling.focus();
        }
    }
}

function verifyOtp() {
    const otpBoxes = document.querySelectorAll('.otp-box');
    let otp = '';
    otpBoxes.forEach(box => {
        otp += box.value;
    });

    const storedOtp = "{{ request.session.otp|escapejs }}"; // Retrieve OTP from session safely
    const checkmarkContainer = document.querySelector('.checkmark-container'); // Get checkmark container

    if (otp === storedOtp) {
        // Set data-verified to true to show checkmark and message
        checkmarkContainer.setAttribute('data-verified', 'true');

        // Optionally, show an alert or perform any other logic
        alert('OTP Verified! You can now reset your password.');
        // Show password fields (you can implement this logic here if needed)
    } else {
        alert('Invalid OTP. Please try again.');
    }
}

function updatePassword() {
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    if (newPassword !== confirmPassword) {
        alert('Passwords do not match. Please try again.');
        return;
    }

    // Logic to send a request to update the password in the backend
    alert('Password updated successfully!');
}
