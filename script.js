const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let message = document.getElementById("message");

    let errorName = name.nextElementSibling.nextElementSibling;
    let errorEmail = email.nextElementSibling.nextElementSibling;
    let errorMessage = message.nextElementSibling.nextElementSibling;

    let success = document.getElementById("success");

    let isValid = true;

    // Name validation
    if (name.value.trim() === "") {
        errorName.textContent = "Name cannot be empty";
        isValid = false;
    } else {
        errorName.textContent = "";
    }

    // Email validation
    let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (email.value.trim() === "") {
        errorEmail.textContent = "Email cannot be empty";
        isValid = false;
    } else if (!email.value.match(pattern)) {
        errorEmail.textContent = "Invalid email format";
        isValid = false;
    } else {
        errorEmail.textContent = "";
    }

    // Message validation
    if (message.value.trim() === "") {
        errorMessage.textContent = "Message cannot be empty";
        isValid = false;
    } else {
        errorMessage.textContent = "";
    }

    // Success message
    if (isValid) {
        success.textContent = "Message Sent Successfully!";

        // Clear form
        name.value = "";
        email.value = "";
        message.value = "";

        // Remove success message after 3 sec
        setTimeout(() => { success.textContent = ""; }, 3000);
    }
}); 