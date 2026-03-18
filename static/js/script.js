/* =========================================
   SOLAR WIZARD NIGERIA - PREMIUM SCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* ==============================
       MOBILE NAVIGATION
    ============================== */
    const menuToggle = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", function () {
            navbar.classList.toggle("active");
        });
    }

    /* ==============================
       MOBILE DROPDOWN TOGGLE
    ============================== */
    const dropdowns = document.querySelectorAll(".dropdown");

    dropdowns.forEach((dropdown) => {
        const link = dropdown.querySelector("a");

        if (link) {
            link.addEventListener("click", function (e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    dropdown.classList.toggle("active");
                }
            });
        }
    });

    /* ==============================
       COUNTER ANIMATION
    ============================== */
    const counters = document.querySelectorAll(".counter");

    if (counters.length > 0) {
        const runCounter = (counter) => {
            counter.innerText = "0";

            const target = +counter.getAttribute("data-target");
            const increment = Math.max(1, target / 200);

            const updateCounter = () => {
                const count = +counter.innerText;

                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCounter, 10);
                } else {
                    counter.innerText = target;
                }
            };

            updateCounter();
        };

        const statsSection = document.querySelector(".stats");

        if (statsSection) {
            let started = false;

            const startCountersOnScroll = () => {
                const sectionTop = statsSection.getBoundingClientRect().top;
                const triggerPoint = window.innerHeight - 100;

                if (!started && sectionTop < triggerPoint) {
                    counters.forEach((counter) => runCounter(counter));
                    started = true;
                    window.removeEventListener("scroll", startCountersOnScroll);
                }
            };

            window.addEventListener("scroll", startCountersOnScroll);
            startCountersOnScroll();
        } else {
            counters.forEach((counter) => runCounter(counter));
        }
    }

    /* ==============================
       TESTIMONIAL SLIDER
    ============================== */
    const testimonials = [
        {
            text: "Solar Wizard transformed our energy system completely.",
            author: "– Business Owner"
        },
        {
            text: "Professional installation and excellent service.",
            author: "– Home Owner"
        },
        {
            text: "Highly reliable solar solutions.",
            author: "– Company Director"
        }
    ];

    let testimonialIndex = 0;

    const testimonialText = document.getElementById("testimonial-text");
    const testimonialAuthor = document.getElementById("testimonial-author");

    if (testimonialText && testimonialAuthor) {
        setInterval(() => {
            testimonialIndex = (testimonialIndex + 1) % testimonials.length;

            testimonialText.innerText = testimonials[testimonialIndex].text;
            testimonialAuthor.innerText = testimonials[testimonialIndex].author;
        }, 4000);
    }

    /* ==============================
       SCROLL REVEAL ANIMATION
    ============================== */
    const reveals = document.querySelectorAll(".reveal");

    function revealOnScroll() {
        reveals.forEach((el) => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                el.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    /* ==============================
       GALLERY LIGHTBOX + SLIDER
    ============================== */
    const galleryImages = document.querySelectorAll(".gallery-img");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeBtn = document.querySelector(".close");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    let currentIndex = 0;

    function showImage() {
        if (lightboxImg && galleryImages.length > 0) {
            lightboxImg.src = galleryImages[currentIndex].src;
        }
    }

    if (galleryImages.length > 0 && lightbox && lightboxImg) {
        galleryImages.forEach((image, index) => {
            image.addEventListener("click", () => {
                currentIndex = index;
                showImage();
                lightbox.style.display = "block";
            });
        });
    }

    if (nextBtn && galleryImages.length > 0) {
        nextBtn.addEventListener("click", () => {
            currentIndex = (currentIndex + 1) % galleryImages.length;
            showImage();
        });
    }

    if (prevBtn && galleryImages.length > 0) {
        prevBtn.addEventListener("click", () => {
            currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
            showImage();
        });
    }

    if (closeBtn && lightbox) {
        closeBtn.addEventListener("click", () => {
            lightbox.style.display = "none";
        });
    }

    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) {
                lightbox.style.display = "none";
            }
        });
    }

    /* ==============================
       KEYBOARD SUPPORT FOR LIGHTBOX
    ============================== */
    document.addEventListener("keydown", (e) => {
        if (lightbox && lightbox.style.display === "block") {
            if (e.key === "ArrowRight" && nextBtn) {
                nextBtn.click();
            }

            if (e.key === "ArrowLeft" && prevBtn) {
                prevBtn.click();
            }

            if (e.key === "Escape") {
                lightbox.style.display = "none";
            }
        }
    });

    /* ==============================
       HERO IMAGE SLIDER
    ============================== */
    const slides = document.querySelectorAll(".slide");
    let currentSlide = 0;

    function nextSlide() {
        if (slides.length === 0) return;

        slides[currentSlide].classList.remove("active");
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add("active");
    }

    if (slides.length > 1) {
        setInterval(nextSlide, 5000);
    }

    /* ==============================
       PROJECT FILTER
    ============================== */
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                filterButtons.forEach((btn) => btn.classList.remove("active"));
                button.classList.add("active");

                const filter = button.getAttribute("data-filter");

                projectCards.forEach((card) => {
                    const category = card.getAttribute("data-category");

                    if (filter === "all" || category === filter) {
                        card.style.display = "block";
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
    }

});