// Page-specific logic for index.html

document.querySelector(".send").onclick = function (event) {

    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let phone = document.getElementById("phone").value.trim();

    // Check empty fields
    if (email === "" || password === "" || phone === "") {
        alert("Please fill all fields!");
        return;
    }

    // Check email
    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email!");
        return;
    }

    // Check password
    if (password.length < 8) {
        alert("Password must be at least 8 characters!");
        return;
    }

    // Check phone
    if (isNaN(phone) || phone.length !== 11) {
        alert("Please enter a valid phone number!");
        return;
    }

    // Get database
    const db = getDB();

    // Find student
    const student = db.students.find(s =>
        s.email === email && s.password === password
    );

    if (!student) {
        alert("Invalid email or password!");
        return;
    }

    // Save current user
    db.currentUser = {
        id: student.id,
        name: student.name,
        email: student.email,
        role: "student"
    };

    saveDB(db);

    alert("Login Successful!");

    window.location.href = "student-dashboard.html";
};
let password = document.getElementById("password");
let eye = document.getElementById("eye");

eye.addEventListener("click", function() {

    if (password.type === "password") {
        password.type = "text";
        eye.classList.replace("fa-eye", "fa-eye-slash");
    } 
    else {
        password.type = "password";
        eye.classList.replace("fa-eye-slash", "fa-eye");
    }

});



