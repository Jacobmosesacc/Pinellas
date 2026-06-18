// ==========================
// ELEMENTS
// ==========================

const menuToggle = document.querySelector(".menu-toggle");
const closeMenu = document.querySelector(".close-menu");
const mobileMenu = document.querySelector(".mobile-menu");

const mobileDropdowns = document.querySelectorAll(".mobile-dropdown");


// ==========================
// OPEN MOBILE MENU
// ==========================

menuToggle.addEventListener("click", () => {
    mobileMenu.classList.add("active");
});


// ==========================
// CLOSE MOBILE MENU
// ==========================

closeMenu.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
});


// ==========================
// CLOSE WHEN CLICKING OUTSIDE
// ==========================

document.addEventListener("click", (e) => {

    if (
        !mobileMenu.contains(e.target) &&
        !menuToggle.contains(e.target)
    ) {
        mobileMenu.classList.remove("active");
    }

});


// ==========================
// MOBILE DROPDOWNS
// ==========================

mobileDropdowns.forEach((dropdown) => {

    const title = dropdown.querySelector("span");
    const submenu = dropdown.querySelector("ul");

    title.addEventListener("click", () => {

        // Close other dropdowns

        mobileDropdowns.forEach((item) => {

            if (item !== dropdown) {

                item.querySelector("ul").style.display = "none";

            }

        });

        // Toggle current dropdown

        if (
            submenu.style.display === "block"
        ) {

            submenu.style.display = "none";

        } else {

            submenu.style.display = "block";

        }

    });

});


// ==========================
// STICKY HEADER EFFECT
// ==========================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 8px 25px rgba(0,0,0,.12)";

    } else {

        header.style.boxShadow =
            "0 2px 15px rgba(0,0,0,.08)";

    }

});




/* ==========================
   HERO WORD ANIMATION
========================== */

const changingWord = document.querySelector(".changing-word");

const words = [
    "BUSINESS",
    "PROPERTY",
    "VISION"
];

let currentWord = 0;

setInterval(() => {

    changingWord.style.opacity = "0";

    setTimeout(() => {

        currentWord++;

        if(currentWord >= words.length){
            currentWord = 0;
        }

        changingWord.textContent = words[currentWord];

        changingWord.style.opacity = "1";

    }, 500);

}, 4000);


// ==========================
// PROJECTS CAROUSEL
// ==========================

const track = document.querySelector(".projects-track");
const cards = document.querySelectorAll(".project-card");
const dots = document.querySelectorAll(".carousel-dots span");

const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");

let currentIndex = 0;

// Set Active Card

function setActiveCard(index){

    cards.forEach(card=>{
        card.classList.remove("active");
    });

    dots.forEach(dot=>{
        dot.classList.remove("active");
    });

    cards[index].classList.add("active");

    if(dots[index]){
        dots[index].classList.add("active");
    }

}

// Scroll To Card

function scrollToCard(index){

    const card = cards[index];

    const trackCenter =
        track.offsetWidth / 2;

    const cardCenter =
        card.offsetLeft +
        card.offsetWidth / 2;

    track.scrollTo({
        left: cardCenter - trackCenter,
        behavior:"smooth"
    });

    setActiveCard(index);

}

// Next Button

nextBtn.addEventListener("click",()=>{

    currentIndex++;

    if(currentIndex >= cards.length){
        currentIndex = 0;
    }

    scrollToCard(currentIndex);

});

// Previous Button

prevBtn.addEventListener("click",()=>{

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = cards.length - 1;
    }

    scrollToCard(currentIndex);

});

// Dots

dots.forEach((dot,index)=>{

    dot.addEventListener("click",()=>{

        currentIndex = index;

        scrollToCard(currentIndex);

    });

});

// Mobile Swipe Detection

let scrollTimeout;

track.addEventListener("scroll",()=>{

    clearTimeout(scrollTimeout);

    scrollTimeout = setTimeout(()=>{

        let closestCard = 0;
        let closestDistance = Infinity;

        cards.forEach((card,index)=>{

            const distance = Math.abs(
                card.offsetLeft -
                track.scrollLeft
            );

            if(distance < closestDistance){

                closestDistance = distance;
                closestCard = index;

            }

        });

        currentIndex = closestCard;

        setActiveCard(currentIndex);

    },100);

});

// Initial State

setActiveCard(0);

window.addEventListener("load",()=>{

    scrollToCard(0);

});



// ==========================
// FAQ ACCORDION
// ==========================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        // Close other open items

        faqItems.forEach(faq => {

            if(faq !== item){
                faq.classList.remove("active");
            }

        });

        // Toggle current item

        item.classList.toggle("active");

    });

});