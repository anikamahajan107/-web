const admissionForm = document.getElementById("admissionForm");

if (admissionForm) {

  admissionForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const dob = document.getElementById("dob").value;
    const mobile = document.getElementById("mobile").value.trim();

    const gender = document.querySelector(
      'input[name="gender"]:checked'
    );

    const course = document.getElementById("course").value;
    const address = document.getElementById("address").value.trim();

    const message = document.getElementById("admissionMessage");

    let error = "";

    if (!name || !email || !dob || !mobile || !course || !address) {
      error = "Please complete all required fields.";
    }

    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      error = "Please enter a valid email address.";
    }

    else if (!/^\d{10}$/.test(mobile)) {
      error = "Mobile number must contain exactly 10 digits.";
    }

    else if (!gender) {
      error = "Please select your gender.";
    }

    if (error) {
      message.textContent = error;
      message.className = "form-message error";
      return;
    }

    message.textContent =
      "Admission form submitted successfully! Thank you, " + name + ".";

    message.className = "form-message success";

    admissionForm.reset();
  });

  admissionForm.addEventListener("reset", function () {

    const message = document.getElementById("admissionMessage");

    message.textContent = "";
    message.className = "form-message";
  });
}