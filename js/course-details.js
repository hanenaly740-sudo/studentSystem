// Page-specific logic for course-details.html

// Get course ID from URL
const params = new URLSearchParams(window.location.search);
const courseId = params.get("id");

// Display course details
function displayCourse() {

    const db = getDB();

    // Find selected course
    const course = db.courses.find(c => c.id === courseId);

    if (!course) {
        document.querySelector(".info").innerHTML =
            "<h3>Course Not Found!</h3>";

        document.querySelector(".course-buttons").style.display = "none";
        return;
    }

    // Display information
    document.getElementById("courseTitle").textContent = course.title;
    document.getElementById("courseCode").textContent = course.code;
    document.getElementById("department").textContent = course.department;
    document.getElementById("instructor").textContent = course.instructor;
    document.getElementById("credits").textContent = course.credits;
    document.getElementById("days").textContent = course.days;
    document.getElementById("time").textContent = course.time;

    // Available seats
    const availableSeats = course.capacity - course.enrolled;

    document.getElementById("availableSeats").textContent =
        Math.max(0, availableSeats);

    // Prerequisites
    document.getElementById("prereq").textContent =
        course.prereq || "None";

    // Description
    document.getElementById("description").textContent =
        course.description;

    // Get buttons
    const enrollBtn = document.getElementById("enrollBtn");
    const waitlistBtn = document.getElementById("waitlistBtn");

    const student = getActiveStudent(db);

    // Check student status
    if (student.registeredCourses.includes(courseId)) {

        enrollBtn.style.display = "none";
        waitlistBtn.style.display = "none";

    } else if (student.waitlistedCourses.includes(courseId)) {

        enrollBtn.style.display = "none";
        waitlistBtn.textContent = "Already Waitlisted";
        waitlistBtn.disabled = true;

    } else if (availableSeats > 0) {

        enrollBtn.style.display = "inline-block";
        waitlistBtn.style.display = "none";

    } else {

        enrollBtn.style.display = "none";
        waitlistBtn.style.display = "inline-block";
    }
}

// Enroll button
document.getElementById("enrollBtn").addEventListener("click", function () {

    registerCourse(courseId);

    // Refresh course information
    displayCourse();
});

// Waitlist button
document.getElementById("waitlistBtn").addEventListener("click", function () {

    registerCourse(courseId);

    // Refresh course information
    displayCourse();
});

// Display course when page loads
displayCourse();
