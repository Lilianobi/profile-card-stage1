function updateTime() {
  const timeElement = document.getElementById("time");
  const now = new Date();
  const formattedTime = now.toLocaleTimeString();
  timeElement.textContent = formattedTime;
}


updateTime();
setInterval(updateTime, 1000);


document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  const successMsg = document.getElementById("success-message");

  const fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    subject: document.getElementById("subject"),
    message: document.getElementById("message")
  };

  const errors = {
    name: document.getElementById("error-name"),
    email: document.getElementById("error-email"),
    subject: document.getElementById("error-subject"),
    message: document.getElementById("error-message")
  };

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // prevent page reload

    // Clear previous errors
    Object.values(errors).forEach(err => err.textContent = "");
    successMsg.style.display = "none";

    let valid = true;

    // Validate Full Name
    if (fields.name.value.trim() === "") {
      errors.name.textContent = "Full name is required.";
      valid = false;
    }

    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (fields.email.value.trim() === "") {
      errors.email.textContent = "Email is required.";
      valid = false;
    } else if (!emailPattern.test(fields.email.value.trim())) {
      errors.email.textContent = "Please enter a valid email.";
      valid = false;
    }

    // Validate Subject
    if (fields.subject.value.trim() === "") {
      errors.subject.textContent = "Subject is required.";
      valid = false;
    }

    // Validate Message
    if (fields.message.value.trim() === "") {
      errors.message.textContent = "Message is required.";
      valid = false;
    } else if (fields.message.value.trim().length < 10) {
      errors.message.textContent = "Message must be at least 10 characters.";
      valid = false;
    }

    // Show success if all valid
    if (valid) {
      form.reset();
      successMsg.style.display = "block";
    }
  });
});
