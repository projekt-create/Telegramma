// register page
const registerForm = document.querySelector(".register-form");
const registerButton = document.querySelector(".register-button");
const Name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");

registerForm.addEventListener("submit", (e) => {
e.preventDefault();
    if (Name.value.trim() != "" && email.value.trim() != "" && password.value.trim() != "") {
        localStorage.setItem("name", Name.value.trim());
        localStorage.setItem("email", email.value.trim());
        localStorage.setItem("password", password.value.trim());
        window.location.href = "/messenger.html";
    }else{
        if (name.value.trim() == "") {
            name.style.border = "1px solid red";
        }else if (email.value.trim() == "") {
            email.style.border = "1px solid red";
        }else if (password.value.trim() == "") {
            password.style.border = "1px solid red";
        }
    }
});



