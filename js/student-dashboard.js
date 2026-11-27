// Page-specific logic for student-dashboard.html

// Get database and active student
const db = getDB();
const student = getActiveStudent(db);

// Display student name and ID
document.getElementById("StudentName").textContent = student.name;
document.getElementById("StudentId").textContent = student.id;

// Calculate enrolled credits
let totalCredits = 0;

student.registeredCourses.forEach(courseId => {
    const course = db.courses.find(c => c.id === courseId);

    if (course) {
        totalCredits += Number(course.credits);
    }
});

document.getElementById("credits").textContent = totalCredits;

// Display registered courses count
document.getElementById("CourseCount").textContent =
    student.registeredCourses.length;

// Display hold status
const hold = document.getElementById("holdStatue");

if (student.hold) {
    hold.textContent = "On Hold";
    hold.style.color = "red";
} else {
    hold.textContent = "No Hold";
    hold.style.color = "green";
}

// Display completed courses
const completedContainer =
    document.getElementById("completedCourses");

student.completedCourses.forEach(courseId => {
    const course = db.courses.find(c => c.id === courseId);

    const courseElement = document.createElement("span");
    courseElement.className = "course-badge";
    courseElement.textContent = course ? course.code : courseId;

    completedContainer.appendChild(courseElement);
});

// Display credit requirements
document.getElementById("minCredits").textContent = db.minCredits;
document.getElementById("maxCredits").textContent = db.maxCredits;


