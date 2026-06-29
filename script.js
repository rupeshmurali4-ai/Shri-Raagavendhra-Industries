window.addEventListener("load", () => {
  const loader = document.getElementById("pageLoader");
  loader.style.opacity = "0";
  setTimeout(() => loader.remove(), 400);
});

const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

document.querySelectorAll(".nav-menu a").forEach(link => {
  link.addEventListener("click", () => navMenu.classList.remove("open"));
});

const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.15 });

reveals.forEach(el => revealObserver.observe(el));

const counters = document.querySelectorAll(".counter");
let countersStarted = false;

const statsSection = document.querySelector(".stats-section");
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      counters.forEach(counter => {
        const target = +counter.dataset.target;
        const isYear = target === 1994;
        const increment = Math.ceil(target / 120);

        const update = () => {
          const current = +counter.innerText.replace(/\+/g, "");
          if (current < target) {
            counter.innerText = isYear ? Math.min(current + increment, target) : Math.min(current + increment, target);
            setTimeout(update, 18);
          } else {
            counter.innerText = target === 100 ? "100%" : `${target}+`;
            if (target === 1994) counter.innerText = "1994";
          }
        };
        update();
      });
    }
  });
}, { threshold: 0.35 });

statsObserver.observe(statsSection);

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    const img = item.dataset.img;
    lightboxImg.src = img;
    lightbox.classList.add("active");
  });
});

const closeLightbox = () => lightbox.classList.remove("active");
lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

const navLinks = document.querySelectorAll(".nav-menu a");
const sections = document.querySelectorAll("section[id]");

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.remove("active"));
      const activeLink = document.querySelector(`.nav-menu a[href="#${entry.target.id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
}, { threshold: 0.6 });

sections.forEach(section => activeObserver.observe(section));

document.querySelector(".contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you! Your message has been submitted successfully.");
  e.target.reset();
}); 