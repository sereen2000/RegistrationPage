document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registrationForm");
    const saveBtn = document.getElementById("saveBtn");
    const inputs = document.querySelectorAll("input, select");

    // Change background color after Save button
    saveBtn.addEventListener("click", function () {
        document.body.style.backgroundColor = "#d1ffd1";
    });

    // Show alert/hint on hover
    inputs.forEach(input => {
        input.addEventListener("mouseover", () => {
            input.setAttribute("title", "Please fill this field carefully.");
        });
    });
});
