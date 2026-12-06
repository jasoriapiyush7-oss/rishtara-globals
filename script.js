
const menuButton = document.getElementById("menu-button");
const menuLinks = document.getElementById("menu-links");

menuButton.addEventListener("click", function () {
    menuLinks.classList.toggle("open");

    if (menuLinks.classList.contains("open")) {
        menuButton.textContent = "Close";
    } else {
        menuButton.textContent = "Menu";
    }
});

const sliderImage = document.getElementById("slider-image");
const sliderCaption = document.getElementById("slider-caption");
const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const sliderCount = document.getElementById("slider-count");
const thumbList = document.getElementById("thumb-list");
const thumbs = document.querySelectorAll(".thumb");

const slides = [
    {
        file: "agricultural_products.jpg",
        name: "Agricultural Products",
        alt: "Crates of fresh vegetables including tomatoes, carrots and turnips"
    },
    {
        file: "industrial-chemicals.jpg",
        name: "Industrial Chemicals",
        alt: "Blue drums of industrial chemicals stacked on pallets in a warehouse"
    },
    {
        file: "makhana.webp",
        name: "Makhana",
        alt: "A handful of puffed makhana over a woven basket of makhana"
    },
    {
        file: "spices.webp",
        name: "Spices",
        alt: "Bowls of colourful whole and ground spices"
    },
    {
        file: "salt.jpg",
        name: "Salts",
        alt: "Coarse white salt crystals on a dark surface with a wooden spoon"
    },
    {
        file: "button_mushroom.webp",
        name: "Mushroom",
        alt: "Button mushrooms in a wooden tray"
    }
];

let slideIndex = 0;

function showSlide() {
    const currentSlide = slides[slideIndex];

    sliderCount.textContent = `${slideIndex + 1} / ${slides.length}`;
    for (const thumb of thumbs) {
        thumb.classList.remove("active");
    }
    thumbs[slideIndex].classList.add("active");

    sliderImage.src = currentSlide.file;
    sliderImage.alt = currentSlide.alt;
    sliderCaption.textContent = currentSlide.name;
}

function nextSlide() {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide();
}

function previousSlide() {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide();
}

if (sliderImage !== null) {
    let slideTimer = setInterval(nextSlide, 5000);

    function restartTimer() {
        clearInterval(slideTimer);
        slideTimer = setInterval(nextSlide, 5000);
    }

    thumbList.addEventListener("click", function (e) {
        for (let i = 0; i < thumbs.length; i++) {
            if (thumbs[i] === e.target) {
                slideIndex = i;
                showSlide();
                restartTimer();
            }
        }
    });

    nextButton.addEventListener("click", function () {
        nextSlide();
        restartTimer();
    });

    previousButton.addEventListener("click", function () {
        previousSlide();
        restartTimer();
    });

    const sliderSection = sliderImage.closest("section");
    sliderSection.addEventListener("mouseenter", function () {
        clearInterval(slideTimer);
    });
    sliderSection.addEventListener("mouseleave", restartTimer);
}

const taglineElement = document.getElementById("typing-tagline");

if (taglineElement !== null) {
    const taglineText = "Rooted in India. Delivered Worldwide.";
    let letterCount = 1;

    function typeLetter() {
        if (letterCount <= taglineText.length) {
            taglineElement.textContent = taglineText.slice(0, letterCount);
            letterCount++;
            setTimeout(typeLetter, 70);
        }
    }

    typeLetter();
}

const rotatingWord = document.getElementById("rotating-word");

if (rotatingWord !== null) {
    let wordIndex = 0;

    setInterval(function () {
        wordIndex = (wordIndex + 1) % slides.length;
        rotatingWord.textContent = slides[wordIndex].name;
        rotatingWord.classList.remove("swap");
        void rotatingWord.offsetWidth;
        rotatingWord.classList.add("swap");
    }, 2000);
}

const counters = document.querySelectorAll(".counter");

function startCounter(counter) {
    const target = parseInt(counter.textContent);
    let current = 0;
    counter.textContent = "0";

    function countUp() {
        if (current < target) {
            current++;
            counter.textContent = `${current}`;
            setTimeout(countUp, 250);
        }
    }

    countUp();
}

const counterObserver = new IntersectionObserver(function (entries) {
    for (const entry of entries) {
        if (entry.isIntersecting) {
            startCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    }
}, { threshold: 0.5 });

for (const counter of counters) {
    counterObserver.observe(counter);
}

const faqList = document.getElementById("faq-list");

if (faqList !== null) {
    faqList.addEventListener("click", function (e) {
        if (e.target.classList.contains("faq-question")) {
            e.target.nextElementSibling.classList.toggle("open");
            e.target.classList.toggle("open-question");
            e.target.setAttribute("aria-expanded", e.target.classList.contains("open-question"));
        }
    });
}



menuButton.setAttribute("aria-controls", "menu-links");
menuButton.setAttribute("aria-expanded", "false");
menuButton.addEventListener("click", function () {
    menuButton.setAttribute("aria-expanded", menuLinks.classList.contains("open"));
});

if (faqList !== null) {
    for (const question of faqList.querySelectorAll(".faq-question")) {
        question.setAttribute("aria-expanded", "false");
    }
}

for (const thumb of thumbs) {
    thumb.setAttribute("tabindex", "0");
    thumb.setAttribute("role", "button");
    thumb.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            thumb.click();
        }
    });
}

const heroSection = document.querySelector(".hero");

if (heroSection !== null) {
    const ticker = document.createElement("div");
    ticker.className = "ticker";
    ticker.setAttribute("aria-hidden", "true");

    const track = document.createElement("div");
    track.className = "ticker-track";

    for (let copy = 0; copy < 4; copy++) {
        for (const slide of slides) {
            const name = document.createElement("span");
            name.textContent = slide.name;
            track.appendChild(name);

            const divider = document.createElement("span");
            divider.className = "divider";
            divider.textContent = "/";
            track.appendChild(divider);
        }
    }

    ticker.appendChild(track);
    heroSection.insertAdjacentElement("afterend", ticker);
}

const contactForm = document.getElementById("contact-form");

if (contactForm !== null) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const lines = [];
        for (const [label, value] of new FormData(contactForm).entries()) {
            lines.push(`${label}: ${value}`);
        }

        window.location.href =
            "mailto:info@rishtaraglobals.co.in?subject=" +
            encodeURIComponent("Website Inquiry") +
            "&body=" +
            encodeURIComponent(lines.join("\n"));
    });
}

const footerYear = document.getElementById("footer-year");

if (footerYear !== null) {
    footerYear.textContent = new Date().getFullYear();
}
