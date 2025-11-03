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

document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.querySelector('.gallery ul');
    const prevButton = document.querySelector('.gallery .prev');
    const nextButton = document.querySelector('.gallery .next');
    const items = document.querySelectorAll('.gallery ul li');
    const totalItems = items.length;
    let index = 0;

    function updateGalleryPosition() {
        const itemWidth = items[0].offsetWidth + 20;
        const galleryWidth = document.querySelector('.gallery').offsetWidth;
        const visibleWidth = galleryWidth - (prevButton.offsetWidth + nextButton.offsetWidth);
        const offset = (visibleWidth - itemWidth) / 2 - 20;
        gallery.style.transform = `translateX(${offset - index * itemWidth}px)`;
    }

    prevButton.addEventListener('click', () => {
        index = (index > 0) ? index - 1 : totalItems - 1;
        updateGalleryPosition();
    });

    nextButton.addEventListener('click', () => {
        index = (index < totalItems - 1) ? index + 1 : 0;
        updateGalleryPosition();
    });

    updateGalleryPosition();
});

const burgerMenu = document.querySelector('.burger-menu');
const navbarLinks = document.querySelector('.navbar ul.navbar-links');

burgerMenu.addEventListener('click', () => {
    navbarLinks.classList.toggle('active');
});
