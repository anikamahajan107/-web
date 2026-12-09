const currentStudent = JSON.parse(
  sessionStorage.getItem("loggedInStudent")
);

if (!currentStudent) {
  window.location.href = "login.html";
} else {

  const putText = (id, value) => {
    const element = document.getElementById(id);

    if (element) {
      element.textContent = value;
    }
  };

  putText("welcomeHeading", "Welcome, " + currentStudent.name + "! 👋");

  putText(
    "studentSubheading",
    "Roll No: " + currentStudent.roll +
    " | " + currentStudent.branch +
    " | Semester: " + currentStudent.semester
  );

  putText("studentName", currentStudent.name);
  putText("studentRoll", currentStudent.roll);
  putText("studentBranch", currentStudent.branch);
  putText("studentSemester", currentStudent.semester);
  putText("studentEmail", currentStudent.email);

  putText("profileName", currentStudent.name);
  putText("profileRoll", currentStudent.roll);
  putText("profileBranch", currentStudent.branch);
  putText("profileSemester", currentStudent.semester);
  putText("profileEmail", currentStudent.email);
}

const logoutButton = document.getElementById("logoutBtn");

if (logoutButton) {
  logoutButton.addEventListener("click", function () {

    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
      sessionStorage.removeItem("loggedInStudent");
      window.location.href = "login.html";
    }
  });
}