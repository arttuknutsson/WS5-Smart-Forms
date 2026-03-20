console.log("JS is working");

const form = document.getElementById("signup-form");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    let isValid = true;

    const fullName = document.getElementById("fullName");
    const fullNameError = document.getElementById("fullName-error");

    const email = document.getElementById("email");
    const emailError = document.getElementById("email-error");

    const phone = document.getElementById("phone");
    const phoneError = document.getElementById("phone-error");

    const age = document.getElementById("age");
    const ageError = document.getElementById("age-error");

    const password = document.getElementById("password");
    const passwordError = document.getElementById("password-error");

    const terms = document.getElementById("terms");
    const termsError = document.getElementById("terms-error");

    const confirmPassword = document.getElementById("confirmPassword");
    const confirmPasswordError = document.getElementById("confirmPassword-error");

    if (fullName.value.trim() === "") {
        fullNameError.textContent = "Full name is required.";
        isValid = false;
    } else if (fullName.value.trim().length < 2) {
        fullNameError.textContent = "Full name must be at least 2 characters long.";
        isValid = false;
    } else {
        fullNameError.textContent = "";
        console.log("Full name looks good");
    }

    if (email.value.trim() === "") {
        emailError.textContent = "Email is required.";
        isValid = false;
    } else if (!email.value.includes("@")) {
        emailError.textContent = "Email must contain @.";
        isValid = false;
    } else {
        emailError.textContent = "";
        console.log("Email looks good");
    }

    if (phone.value.trim() === "") {
        phoneError.textContent = "Phone number is required.";
        isValid = false;
    } else if (phone.value.trim().length < 7) {
        phoneError.textContent = "Phone number must be at least 7 digits.";
        isValid = false;
    } else {
        phoneError.textContent = "";
        console.log("Phone looks good");
    }

    if (age.value.trim() === "") {
        ageError.textContent = "Age is required.";
        isValid = false;
    } else if (Number(age.value) < 18) {
        ageError.textContent = "You must be at least 18 years old.";
        isValid = false;
    } else if (Number(age.value) > 120) {
        ageError.textContent = "Age must be realistic.";
        isValid = false;
    } else {
        ageError.textContent = "";
        console.log("Age looks good");
    }

    if (password.value.trim() === "") {
        passwordError.textContent = "Password is required.";
        isValid = false;
    } else if (password.value.length < 8) {
        passwordError.textContent = "Password must be at least 8 characters.";
        isValid = false;
    } else {
        passwordError.textContent = "";
        console.log("Password looks good");
    }

    if (confirmPassword.value.trim() === "") {
        confirmPasswordError.textContent = "Please confirm your password.";
        isValid = false;
    } else if (password.value.trim() === "") {
        confirmPasswordError.textContent = "Enter password first.";
        isValid = false;
    } else if (confirmPassword.value !== password.value) {
        confirmPasswordError.textContent = "Passwords do not match.";
        isValid = false;
    } else {
        confirmPasswordError.textContent = "";
        console.log("Passwords match");
    }

    if (!terms.checked) {
        termsError.textContent = "You must accept the terms and conditions.";
        isValid = false;
    } else {
        termsError.textContent = "";
        console.log("Terms accepted");
    }

if (isValid) {
    alert("Form submitted successfully!");
} else {
    console.log("Form has errors");
}
});