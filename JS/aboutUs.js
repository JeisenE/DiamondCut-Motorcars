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

const burgerMenu = document.querySelector('.burger-menu');
const navbarLinks = document.querySelector('.navbar ul.navbar-links');

burgerMenu.addEventListener('click', () => {
    navbarLinks.classList.toggle('active');
});
