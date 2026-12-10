// ===== WD1-L4: Student Grades (External JavaScript) =====

// Arrays used as containers for the student names and grades.
// Index 0 of studentNames matches index 0 of studentGrades, and so on.
var studentNames  = ["Juan Dela Cruz", "Maria Santos", "Pedro Reyes", "Ana Garcia", "Jose Ramos"];
var studentGrades = [92, 86, 78, 74, 81];

// Passing grade (constant, cannot be changed)
const PASSING_GRADE = 75;

// Function: returns the remarks for a given grade
function getRemarks(grade) {
  if (grade >= 90) {
    return "Outstanding";
  } else if (grade >= 85) {
    return "Very Satisfactory";
  } else if (grade >= 80) {
    return "Satisfactory";
  } else if (grade >= PASSING_GRADE) {
    return "Fair";
  } else {
    return "Did Not Meet Expectations";
  }
}

// Function: returns "Passed" or "Failed" for a given grade
function getStatus(grade) {
  return grade >= PASSING_GRADE ? "Passed" : "Failed";
}

// Function: loops through the arrays and evaluates every student
function evaluateStudents() {
  var tableBody = document.getElementById("results");
  var passedCount = 0;

  // One for loop replaces the repeated grade evaluations:
  // it accesses each name and grade by index and evaluates them.
  for (var i = 0; i < studentNames.length; i++) {
    var name    = studentNames[i];
    var grade   = studentGrades[i];
    var remarks = getRemarks(grade);
    var status  = getStatus(grade);

    if (status === "Passed") {
      passedCount++;
    }

    // Print in the HTML body (one table row per student)
    tableBody.innerHTML +=
      "<tr>" +
        "<td>" + (i + 1) + "</td>" +
        "<td>" + name + "</td>" +
        "<td>" + grade + "</td>" +
        "<td>" + remarks + "</td>" +
        "<td class='" + status.toLowerCase() + "'>" + status + "</td>" +
      "</tr>";

    // Print in the console as well
    console.log(name + " - " + grade + " - " + remarks + " (" + status + ")");
  }

  // Summary line below the table
  document.getElementById("summary").innerHTML =
    "Passed: " + passedCount + " out of " + studentNames.length + " students";
}

// Run the evaluation when the page loads
evaluateStudents();