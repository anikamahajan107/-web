const calculateButton = document.getElementById("calculateBtn");

if (calculateButton) {

  calculateButton.addEventListener("click", function () {

    const marks = [];

    for (let i = 1; i <= 5; i++) {

      const value = document.getElementById("mark" + i).value;

      if (value === "") {
        showError("Please enter marks for all five subjects.");
        return;
      }

      const mark = Number(value);

      if (!Number.isFinite(mark) || mark < 0 || mark > 100) {
        showError("Each subject mark must be between 0 and 100.");
        return;
      }

      marks.push(mark);
    }

    const total = marks.reduce((sum, mark) => sum + mark, 0);

    const percentage = total / 5;

    let grade;

    if (percentage >= 90) {
      grade = "A+";
    }

    else if (percentage >= 80) {
      grade = "A";
    }

    else if (percentage >= 70) {
      grade = "B";
    }

    else if (percentage >= 60) {
      grade = "C";
    }

    else if (percentage >= 50) {
      grade = "D";
    }

    else {
      grade = "F";
    }

    document.getElementById("calculatorMessage").textContent = "";

    document.getElementById("calculatorResult").innerHTML =
      "<h3>Result</h3>" +
      "<p><strong>Total Marks:</strong> " + total + " / 500</p>" +
      "<p><strong>Percentage:</strong> " + percentage.toFixed(2) + "%</p>" +
      "<p><strong>Grade:</strong> " + grade + "</p>";
  });

  function showError(message) {

    document.getElementById("calculatorMessage").textContent = message;

    document.getElementById("calculatorMessage").className =
      "form-message error";

    document.getElementById("calculatorResult").textContent = "";
  }
}