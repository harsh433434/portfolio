/* ============================================
   PRELOADER
============================================ */
window.onload = () => {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 1200);
};

/* ============================================
   DARK MODE
============================================ */
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    toggleBtn.innerHTML = document.body.classList.contains("dark-mode")
        ? `<i class="fa-solid fa-sun"></i>`
        : `<i class="fa-solid fa-moon"></i>`;
});

/* ============================================
   PARTICLE BACKGROUND
============================================ */
particlesJS.load("particles-js",
    "https://raw.githubusercontent.com/VincentGarreau/particles.js/master/demo/particles.json"
);

/* ============================================
   GSAP ANIMATIONS
============================================ */
gsap.from(".hero-left", {
    x: -150,
    opacity: 0,
    duration: 1.2
});

gsap.from(".hero-right", {
    x: 150,
    opacity: 0,
    duration: 1.2
});

gsap.utils.toArray(".section-title").forEach((title) => {
    gsap.from(title, {
        scrollTrigger: title,
        y: 80,
        opacity: 0,
        duration: 1
    });
});

/* ============================================
   3D TILT
============================================ */
VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
    max: 20,
    speed: 500,
    glare: true,
    "max-glare": 0.3
});

/* ============================================
   COUNTER ANIMATION
============================================ */
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
    let target = +counter.getAttribute("data-target");
    let count = 0;
    let speed = target / 200;

    function updateCounter() {
        if (count < target) {
            count += speed;
            counter.textContent = Math.floor(count);
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target;
        }
    }

    // Trigger when visible
    const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            updateCounter();
            observer.disconnect();
        }
    });

    observer.observe(counter);
});

/* ============================================
   PROJECT FILTER
============================================ */
const filterBtns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {

        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        cards.forEach(card => {
            const category = card.getAttribute("data-category");

            if (filter === "all" || filter === category) {
                card.style.display = "block";
                gsap.from(card, { scale: 0.8, opacity: 0, duration: 0.6 });
            } else {
                card.style.display = "none";
            }
        });
    });
});

/* ============================================
   TESTIMONIAL SLIDER (Swiper.js)
============================================ */
var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    pagination: { el: ".swiper-pagination" },
    loop: true,
    autoplay: { delay: 3000 }
});
