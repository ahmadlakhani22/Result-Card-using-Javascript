   var num1 = +prompt("Enter English marks (out of 100): ");
while (num1 < 0 || num1 > 100 || isNaN(num1)) {
    alert("Marks invalid");
    num1 = +prompt("Enter English marks (out of 100): ");
}
 var num2 = +prompt("Enter Urdu marks (out of 100): ");
while (num2 < 0 || num2 > 100 || isNaN(num2)) {
    alert("Marks invalid");
    num2 = +prompt("Enter Urdu marks (out of 100): ");
}
var num3 = +prompt("Enter Islamiyat marks (out of 50): ");
while (num3 < 0 || num3 > 50 || isNaN(num3)) {
    alert("Marks invalid");
    num3 = +prompt("Enter Islamiyat marks (out of 50): ");
}
var num4 = +prompt("Enter Biology marks (out of 100): ");
while (num4 < 0 || num4 > 100 || isNaN(num4)) {
    alert("Marks invalid");
    num4 = +prompt("Enter Biology marks (out of 100): ");
}
var num5 = +prompt("Enter Computer marks (out of 100): ");
while (num5 < 0 || num5 > 100 || isNaN(num5)) {
    alert("Marks invalid");
    num5 = +prompt("Enter Computer marks (out of 100): ");
}
document.getElementById("o1").innerHTML = num1;
document.getElementById("o2").innerHTML = num2;
document.getElementById("o3").innerHTML = num3;
document.getElementById("o4").innerHTML = num4;
document.getElementById("o5").innerHTML = num5;


var totalMarks = 450
var obtainedMarks = num1 + num2 + num3 + num4 + num5;
var percentage = (obtainedMarks / totalMarks * 100).toFixed(2)
var grade;

document.getElementById("t-marks").innerHTML = percentage + "%"

if (percentage >= 85 && percentage <= 100) {
    grade = "A+"
} else if (percentage >= 70 && percentage < 85) {
    grade = "A"
} else if (percentage >= 60 && percentage < 70) {
    grade = "B"
} else if (percentage >= 50 && percentage < 60) { 
    grade = "C"
} else if (percentage >= 40 && percentage < 50) { 
    grade = "D"
} else if (percentage < 40 && percentage >= 0) {
    grade = "F"
}
 document.getElementById("grade").innerHTML = grade;