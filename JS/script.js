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

let currentIndex = 0;

function showSlide(index) {
    const sections = document.querySelectorAll('.video-section');
    const dots = document.querySelectorAll('.dot');

    sections.forEach((section, i) => {
        const video = section.querySelector('video');
        if (i === index) {
            section.style.display = 'flex';
            section.classList.add('active');
            dots[i].classList.add('active');
            video.play(); 
        } else {
            section.style.display = 'none';
            section.classList.remove('active');
            dots[i].classList.remove('active');
            video.pause();
        }
    });

    currentIndex = index;
}

function currentSlide(index) {
    const sections = document.querySelectorAll('.video-section');
    if (index !== currentIndex) {
        const direction = index > currentIndex ? 'right' : 'left';
        transitionSlide(currentIndex, index, `slide-out-${direction === 'right' ? 'left' : 'right'}`, `slide-in-${direction}`);
    }
}

function transitionSlide(fromIndex, toIndex, outClass, inClass) {
    const sections = document.querySelectorAll('.video-section');
    const dots = document.querySelectorAll('.dot');

    const fromVideo = sections[fromIndex].querySelector('video');
    const toVideo = sections[toIndex].querySelector('video');

    sections[toIndex].style.display = 'flex';
    sections[fromIndex].classList.add(outClass);
    sections[toIndex].classList.add(inClass);

    setTimeout(() => {
        sections[fromIndex].classList.remove('active', outClass);
        sections[fromIndex].style.display = 'none';
        sections[toIndex].classList.remove(inClass);
        sections[toIndex].classList.add('active');
        dots[fromIndex].classList.remove('active');
        dots[toIndex].classList.add('active');

        fromVideo.pause();
        toVideo.play();

        currentIndex = toIndex;
    }, 500);
}

showSlide(0);

const list = document.querySelector(".list");
const arrowBtns = document.querySelectorAll(".wrapper i");
const firstCardWidth = list.querySelector(".sold-car").offsetWidth;
let isDragging = false, startX, startScrollLeft;
const listChildrens = [...list.children];
let carPerview = Math.round(list.offsetWidth / firstCardWidth);

listChildrens.slice(-carPerview).reverse().forEach(car => {
    list.insertAdjacentHTML("afterbegin", car.outerHTML);
});

listChildrens.slice(-carPerview).reverse().forEach(car => {
    list.insertAdjacentHTML("beforeend", car.outerHTML);
});

arrowBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        list.scrollLeft += btn.id === "left" ? -firstCardWidth : firstCardWidth;
    });
});

const dragStart = (e) => {
    e.preventDefault();
    isDragging = true;
    list.classList.add("dragging");
    startX = e.pageX || e.touches[0].pageX;
    startScrollLeft = list.scrollLeft;
}

const dragging = (e) => {
    if (!isDragging) return;
    const x = e.pageX || e.touches[0].pageX;
    list.scrollLeft = startScrollLeft - (x - startX);
}

const dragStop = () => {
    isDragging = false;
    list.classList.remove("dragging");
}

const infiniteScroll = () => {
    if (list.scrollLeft === 0) {
        list.classList.add("no-transition");
        list.scrollLeft = list.scrollWidth - (2 * list.offsetWidth);
        list.classList.remove("no-transition");
    } else if (Math.ceil(list.scrollLeft) === list.scrollWidth - list.offsetWidth) {
        list.classList.add("no-transition");
        list.scrollLeft = list.offsetWidth;
        list.classList.remove("no-transition");
    }
}

list.addEventListener("mousedown", dragStart);
list.addEventListener("mousemove", dragging);
document.addEventListener("mouseup", dragStop);

list.addEventListener("touchstart", dragStart);
list.addEventListener("touchmove", dragging);
document.addEventListener("touchend", dragStop);

list.addEventListener("scroll", infiniteScroll);


const burgerMenu = document.querySelector('.burger-menu');
const navbarLinks = document.querySelector('.navbar ul.navbar-links');

burgerMenu.addEventListener('click', () => {
    navbarLinks.classList.toggle('active');
});
