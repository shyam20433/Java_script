let username = document.getElementById("username");
let age = document.getElementById("age");
let course = document.getElementById("course");
let phone = document.getElementById("phone");
let photo = document.getElementById("image");  // Corrected ID
let disp_user = document.getElementById("disp_user");
let disp_age = document.getElementById("disp_age");
let disp_course = document.getElementById("disp_course");
let disp_phone = document.getElementById("disp_phone");  // Fixed typo
let disp_photo = document.getElementById("disp_photo");
let submit = document.getElementById("submit");

submit.onclick = function (event) {
    event.preventDefault(); // Prevent page redirection

    disp_user.textContent = `USERNAME = ${username.value}`;
    disp_age.textContent = `AGE = ${age.value}`;
    disp_course.textContent = `COURSE = ${course.value}`;
    disp_phone.textContent = `PHONE = ${phone.value}`;

    // Handling Image File
    if (photo.files.length > 0) {
        let file = photo.files[0];
        let reader = new FileReader();

        reader.onload = function (e) {
            disp_photo.innerHTML = `<img src="${e.target.result}" width="100" height="100">`;
        };
        reader.readAsDataURL(file);
    } else {
        disp_photo.textContent = "No Photo Selected";
    }
};
