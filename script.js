// Form validation and submission handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('deletionForm');
    const emailInput = document.getElementById('email');
    const usernameInput = document.getElementById('username');
    const confirmCheckbox = document.getElementById('confirm');
    const modal = document.getElementById('successModal');

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Real-time validation
    emailInput.addEventListener('blur', function() {
        validateEmail();
    });

    emailInput.addEventListener('input', function() {
        if (emailInput.classList.contains('error')) {
            validateEmail();
        }
    });

    usernameInput.addEventListener('blur', function() {
        validateUsername();
    });

    usernameInput.addEventListener('input', function() {
        if (usernameInput.classList.contains('error')) {
            validateUsername();
        }
    });

    confirmCheckbox.addEventListener('change', function() {
        validateConfirmation();
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate all fields
        const isEmailValid = validateEmail();
        const isUsernameValid = validateUsername();
        const isConfirmed = validateConfirmation();

        if (isEmailValid && isUsernameValid && isConfirmed) {
            submitForm();
        }
    });

    function validateEmail() {
        const email = emailInput.value.trim();
        const errorElement = document.getElementById('emailError');

        if (email === '') {
            showError(emailInput, errorElement, 'Email address is required');
            return false;
        } else if (!emailRegex.test(email)) {
            showError(emailInput, errorElement, 'Please enter a valid email address');
            return false;
        } else {
            clearError(emailInput, errorElement);
            return true;
        }
    }

    function validateUsername() {
        const username = usernameInput.value.trim();
        const errorElement = document.getElementById('usernameError');

        if (username === '') {
            showError(usernameInput, errorElement, 'Username is required');
            return false;
        } else if (username.length < 3) {
            showError(usernameInput, errorElement, 'Username must be at least 3 characters');
            return false;
        } else {
            clearError(usernameInput, errorElement);
            return true;
        }
    }

    function validateConfirmation() {
        const errorElement = document.getElementById('confirmError');

        if (!confirmCheckbox.checked) {
            errorElement.textContent = 'You must confirm that you understand this action is permanent';
            return false;
        } else {
            errorElement.textContent = '';
            return true;
        }
    }

    function showError(input, errorElement, message) {
        input.classList.add('error');
        errorElement.textContent = message;
    }

    function clearError(input, errorElement) {
        input.classList.remove('error');
        errorElement.textContent = '';
    }

    function submitForm() {
        const submitButton = form.querySelector('button[type="submit"]');
        const email = emailInput.value.trim();
        const username = usernameInput.value.trim();
        const reason = document.getElementById('reason').value.trim();

        // Disable form during submission
        submitButton.disabled = true;
        submitButton.textContent = 'Submitting...';

        // Simulate form submission (in production, this would be an API call)
        setTimeout(function() {
            // In a real application, you would send the data to a server
            // For now, we'll just show the success modal
            console.log('Account deletion request submitted:', {
                email: email,
                username: username,
                reason: reason,
                timestamp: new Date().toISOString()
            });

            // Show success modal
            document.getElementById('confirmedEmail').textContent = email;
            showModal();

            // Reset form
            form.reset();
            submitButton.disabled = false;
            submitButton.textContent = 'Submit Deletion Request';
        }, 1500);
    }

    function showModal() {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        
        // Trap focus in modal
        const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (focusableElements.length > 0) {
            focusableElements[0].focus();
        }
    }

    // Close modal function (accessible globally)
    window.closeModal = function() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        
        // Return focus to first form element
        emailInput.focus();
    };

    // Close modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            window.closeModal();
        }
    });

    // Close modal on background click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            window.closeModal();
        }
    });
});
