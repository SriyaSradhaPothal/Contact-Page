// contact from validation script

// email validation regex pattern
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// DOM elements
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const successMessage = document.getElementById('successMessage');

// validation functions
function validateName(name) {
    const trimmedName = name.trim();
    if (trimmedName.length === 0) {
        return 'Name is required';
    }
    if (trimmedName.length < 2) {
        return 'Name must be at least 2 characters long';
    }
    if (!/^[a-zA-Z\s]+$/.test(trimmedName)) {
        return 'Name can only contain letters and spaces';
    }
    return '';
}

function validateEmail(email) {
    const trimmedEmail = email.trim();
    if (trimmedEmail.length === 0){
        return 'Email is required';
    }
    if (!emailRegex.test(trimmedEmail)) {
        return 'Please enter a valid email address';
    }
    return '';
}

function validateMessage(message){
    const trimmedMessage = message.trim();
    if (trimmedMessage.length === 0) {
        return 'Message is required';
    }
    if (trimmedMessage.length < 10) {
        return 'Message must be at least 10 characters long';
    }
    if (trimmedMessage.length > 1000) {
        return 'Message must be less than 1000 characters';
    }
    return '';
}

// Display error message 

function showError(errorElement, message) {
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

// clear error message
function clearError(errorElement) {
    errorElement.textContent = '';
    errorElement.classList.remove('show');
}

// update input visual state
function updateInputState(input, isValid) {
    if (isValid) {
        input.classList.remove('error');
        input.classList.add('valid');
    } else {
        input.classList.remove('valid');
        input.classList.add('error');
    }
}

// Validate individual field
function validateField(input, errorElement, validator) {
    const value = input.value;
    const error = validator(value);
    
    if (error) {
        showError(errorElement, error);
        updateInputState(input, false);
        return false;
    } else {
        clearError(errorElement);
        updateInputState(input, true);
        return true;
    }
}

// Validate all fields
function validateForm() {
    const isNameValid = validateField(nameInput, nameError, validateName);
    const isEmailValid = validateField(emailInput, emailError, validateEmail);
    const isMessageValid = validateField(messageInput, messageError, validateMessage);
    
    return isNameValid && isEmailValid && isMessageValid;
}

// Show success message
function showSuccessMessage() {
    successMessage.textContent = 'Thank you! Your message has been sent successfully.';
    successMessage.classList.add('show');
    
    // Hide success message after 5 seconds
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 5000);
}

// Reset form
function resetForm() {
    form.reset();
    clearError(nameError);
    clearError(emailError);
    clearError(messageError);
    nameInput.classList.remove('error', 'valid');
    emailInput.classList.remove('error', 'valid');
    messageInput.classList.remove('error', 'valid');
    successMessage.classList.remove('show');
}

// Event listeners
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent default form submission
    
    if (validateForm()) {
        // Form is valid - show success message
        showSuccessMessage();
        
        // Reset form after a short delay
        setTimeout(() => {
            resetForm();
        }, 2000);
    } else {
        // Form is invalid - focus on first invalid field
        const firstInvalidField = form.querySelector('.error');
        if (firstInvalidField) {
            firstInvalidField.focus();
        }
    }
});

// Real-time validation on input
nameInput.addEventListener('blur', function() {
    validateField(nameInput, nameError, validateName);
});

emailInput.addEventListener('blur', function() {
    validateField(emailInput, emailError, validateEmail);
});

messageInput.addEventListener('blur', function() {
    validateField(messageInput, messageError, validateMessage);
});

// Clear validation state on input
nameInput.addEventListener('input', function() {
    if (nameInput.classList.contains('error')) {
        clearError(nameError);
        nameInput.classList.remove('error');
    }
});

emailInput.addEventListener('input', function() {
    if (emailInput.classList.contains('error')) {
        clearError(emailError);
        emailInput.classList.remove('error');
    }
});

messageInput.addEventListener('input', function() {
    if (messageInput.classList.contains('error')) {
        clearError(messageError);
        messageInput.classList.remove('error');
    }
});

// Additional validation for special characters and edge cases
function validateSpecialCharacters(input, fieldName) {
    const value = input.value;
    
    // Check for potentially harmful characters
    const dangerousChars = /[<>'"&]/;
    if (dangerousChars.test(value)) {
        return `${fieldName} contains invalid characters`;
    }
    
    return '';
}

// Enhanced email validation for edge cases
function validateEmailEdgeCases(email) {
    const trimmedEmail = email.trim();
    
    // Check for multiple @ symbols
    if ((trimmedEmail.match(/@/g) || []).length > 1) {
        return 'Email cannot contain multiple @ symbols';
    }
    
    // Check for consecutive dots
    if (trimmedEmail.includes('..')) {
        return 'Email cannot contain consecutive dots';
    }
    
    // Check for spaces
    if (trimmedEmail.includes(' ')) {
        return 'Email cannot contain spaces';
    }
    
    // Check for valid domain
    const domain = trimmedEmail.split('@')[1];
    if (domain && !domain.includes('.')) {
        return 'Email must have a valid domain';
    }
    
    return '';
}

// Update email validation to include edge cases
const originalValidateEmail = validateEmail;
validateEmail = function(email) {
    const basicError = originalValidateEmail(email);
    if (basicError) return basicError;
    
    return validateEmailEdgeCases(email);
};

console.log('Contact form validation script loaded successfully!');
