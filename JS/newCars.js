const dropdown = document.querySelector('.dropdown');

dropdown.addEventListener('click', () => {
    dropdown.classList.toggle('active');
});

document.getElementById("home-link").addEventListener("click", function() {
    window.location.href = '.._HTML/home.html';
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

const filterButtons = document.querySelectorAll('.item');
const cards = document.querySelectorAll('.card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const brand = button.getAttribute('data-brand');
        filterCars(brand);
    });
});

function filterCars(brand) {
    cards.forEach(card => {
        if (brand === "All" || card.getAttribute("data-brand") === brand) {
            card.classList.remove('pop-out');
            card.classList.add('pop-in');
            setTimeout(() => {
                card.style.display = "block";
            }, 300); 
        } else {
            card.classList.remove('pop-in');
            card.classList.add('pop-out');
            setTimeout(() => {
                card.style.display = "none";
            }, 300);
        }
    });
}

filterCars("All");

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = Math.ceil(slides.length / 5);

function showSlide(slideIndex) {
    const filter = document.getElementById('carousel');
    const slideWidth = filter.offsetWidth / 5; 
    const newTransform = -slideWidth * 5 * slideIndex;
    filter.style.transform = `translateX(${newTransform}px)`;
}

function prevSlide() {
    currentSlide = (currentSlide > 0) ? currentSlide - 1 : totalSlides - 1;
    showSlide(currentSlide);
}

function nextSlide() {
    currentSlide = (currentSlide < totalSlides - 1) ? currentSlide + 1 : 0;
    showSlide(currentSlide);
}

showSlide(currentSlide);

const popup = document.getElementById("popup");
const closeBtn = document.getElementById("closeBtn");

function showPopup() {
    popup.style.display = "block";
}

function closePopup() {
    popup.style.display = "none";
}

closeBtn.addEventListener('click', closePopup);

window.addEventListener('click', (event) => {
    if (event.target == popup) {
        closePopup();
    }
});

const shopButtons = document.querySelectorAll('.featured_button');
shopButtons.forEach(button => {
    button.addEventListener('click', showPopup);
});

const burgerMenu = document.querySelector('.burger-menu');
const navbarLinks = document.querySelector('.navbar ul.navbar-links');

burgerMenu.addEventListener('click', () => {
    navbarLinks.classList.toggle('active');
});
