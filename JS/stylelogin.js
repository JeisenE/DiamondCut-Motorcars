const dropdown = document.querySelector('.dropdown');
dropdown.addEventListener('click', () => {
    dropdown.classList.toggle('active');
});

document.getElementById("home-link").addEventListener("click", function() {
    window.location.href = '../HTML/home.html';
});

document.getElementById("usedCars-link").addEventListener("click", function() {
    window.location.href = '../HTML/usedCars.html';
});

document.getElementById("newCars-link").addEventListener("click", function() {
    window.location.href = '../HTML/newCars.html';
});

document.getElementById("showroom-link").addEventListener("click", function() {
    window.location.href = '../HTML/showroom.html';
});

document.getElementById("aboutUs-link").addEventListener("click", function() {
    window.location.href = '../HTML/aboutUs.html';
});

document.getElementById("login-link").addEventListener("click", function() {
    window.location.href = '../HTML/login.html';
});

const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

signUpButton.addEventListener('click', () => {
    container.classList.add("active");
});

signInButton.addEventListener('click', () => {
    container.classList.remove("active");
});

function checkAlphanumeric(input) {
    const alphanumericPattern = /^(?=.*[a-zA-Z])(?=.*[0-9])/;
    return alphanumericPattern.test(input);
}

function validateRegistration() {
    const name = document.getElementById('Username').value;
    const email = document.getElementById('Email').value;
    const phone = document.getElementById('PhoneNumber').value;
    const password = document.getElementById('Password').value;
    const confpassword = document.getElementById('ConfirmPassword').value;
    const agreement = document.getElementById('agreement').checked;

    if (name.length < 4) {
        alert("Name must be at least 4 letters long!");
    } else if (!email.endsWith("@gmail.com")) {
        alert("Email must end with @gmail.com!");
    } else if (!/^\d+$/.test(phone)) {
        alert("Phone Number must be digits only");
    } else if (!checkAlphanumeric(password)) {
        alert("The password must contain letters and numbers!");
    } else if (password !== confpassword) {
        alert("Confirm password must be the same as Password.");
    } else if (!agreement) {
        alert("You must agree to the terms and services");
    } else {
        alert("Registration Successful!");
        window.location.href = '../HTML/home.html';
    }
}

function validateLogin() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (!email.endsWith("@gmail.com")) {
        alert("Email must end with @gmail.com!");
    } else if (!checkAlphanumeric(password)) {
        alert("The password must contain letters and numbers!");
    } else {
        alert("Login Successful!");
        window.location.href = '../HTML/home.html'; 
    }
}

const burgerMenu = document.querySelector('.burger-menu');
const navbarLinks = document.querySelector('.navbar ul.navbar-links');

burgerMenu.addEventListener('click', () => {
    navbarLinks.classList.toggle('active');
});