// Classroom demonstration only: credentials are stored in client-side JavaScript.

const students = [
  {
    roll: "2512009",
    password: "anika123",
    name: "Anika Mahajan",
    branch: "Computer Science & Engineering",
    semester: "3rd",
    email: "anika@example.com"
  },
  {
    roll: "16",
    password: "ishanvi123",
    name: "Ishanvi Gupta",
    branch: "Computer Science & Engineering",
    semester: "3rd",
    email: "ishanvi@example.com"
  },
  {
    roll: "13",
    password: "pearl123",
    name: "Pearl Bhat",
    branch: "Computer Science & Engineering",
    semester: "3rd",
    email: "pearl@example.com"
  }
];

const loginButton = document.getElementById("loginBtn");

if (loginButton) {
  loginButton.addEventListener("click", function () {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    if (username === "" || password === "") {
      message.textContent = "Please enter both roll number and password.";
      message.className = "form-message error";
      return;
    }

    const student = students.find(
      s => s.roll === username && s.password === password
    );

    if (student) {
      sessionStorage.setItem("loggedInStudent", JSON.stringify(student));
      window.location.href = "student-portal.html";
    } else {
      message.textContent = "Invalid roll number or password. Please try again.";
      message.className = "form-message error";
    }
  });

  document.getElementById("showPassword").addEventListener("change", function () {
    document.getElementById("password").type =
      this.checked ? "text" : "password";
  });
}