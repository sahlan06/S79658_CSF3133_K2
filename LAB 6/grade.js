// ============================================================================
// Identified Errors & Fixes (At least 8 errors documented)
// Error 1 (grade.html, Line 19): Wrong script filename "grades.js" -> changed to "grade.js".
// Error 2 (grade.html, Line 9): onsubmit="checkMark()" missing "return" -> changed to onsubmit="return checkMark()" to stop page reload.
// Error 3 (grade.js, Line 5): Assignment "=" used in if (name = "") instead of comparison -> fixed empty name check with .trim() === "".
// Error 4 (grade.js, Line 9): Misspelled isNan(mark) -> fixed to isNaN(mark).
// Error 5 (grade.js, Line 14): Used "&&" instead of "||" in mark < 0 && mark > 100 -> fixed to mark < 0 || mark > 100.
// Error 6 (grade.js, Line 30): Invalid property style.colour -> fixed to style.color.
// Error 7 (grade.js, Line 31): return true caused form submit/refresh -> changed to return false so result stays on page.
// Error 8 (grade.js, Line 38): Loop started at i = 1 instead of i = 0, skipping grade "A" -> fixed to let i = 0.
// Error 9 (grade.html, Line 17): onclick="showtable()" casing mismatch with showTable() -> fixed to showTable().
// ============================================================================

function checkMark() {
  let name = document.forms["gradeForm"]["name"].value;
  let markInput = document.forms["gradeForm"]["mark"].value;

  // Check for empty name
  if (name.trim() === "") {
    alert("Name must be filled out.");
    return false;
  }

  // [Part 2 - Item 5] Check for empty mark field before numeric/range checks
  if (markInput.trim() === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  // Check for non-numeric input
  if (isNaN(markInput)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  let mark = parseInt(markInput, 10);

  // Check for marks outside 0-100 range
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  // Determine letter grade
  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  // Display result message
  let resultElement = document.getElementById("result");
  resultElement.innerHTML = name + " got grade " + grade;

  // [Part 2 - Item 6] Set result color based on grade (green for A & B, orange for C, red for F)
  if (grade === "A" || grade === "B") {
    resultElement.style.color = "green";
  } else if (grade === "C") {
    resultElement.style.color = "orange";
  } else {
    resultElement.style.color = "red";
  }

  // [Part 2 - Item 8] Display current date and time when grade was checked
  let checkedTimeElement = document.getElementById("checkedTime");
  checkedTimeElement.innerHTML = "Checked on: " + new Date();
  checkedTimeElement.style.color = resultElement.style.color;

  // Keep result on screen without reloading the page
  return false;
}

// [Part 2 - Item 7] Generate a random whole number from 0 to 100 into the mark input
function generateRandomMark() {
  let randomMark = Math.floor(Math.random() * 101);
  document.getElementById("mark").value = randomMark;
}

function showTable() {
  let grades = ["A", "B", "C", "F"];
  let ranges = ["80-100", "65-79", "50-64", "0-49"];
  let tableHTML = "<table>";
  tableHTML += "<tr><th>Grade</th><th>Mark range</th></tr>";

  // Start at index 0 so all four grades (A, B, C, F) are included
  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }

  tableHTML += "</table>";
  document.getElementById("tableContainer").innerHTML = tableHTML;
}