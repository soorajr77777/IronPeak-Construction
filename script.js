const revealElements = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const serviceCards = document.querySelectorAll(".service-card");
const timeline = document.querySelector(".timeline");
const timelineProgress = document.getElementById("timelineProgress");
const progressLine = document.getElementById("progressLine");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const parallaxSections = document.querySelectorAll(".parallax");

serviceCards.forEach((card, index) => {
  card.style.setProperty("--stagger-delay", `${index * 0.15}s`);
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

let countersStarted = false;
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        counters.forEach((counter) => animateCounter(counter));
      }
    });
  },
  { threshold: 0.5 }
);

if (counters[0]) {
  counterObserver.observe(counters[0]);
}

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  const duration = 1600;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(progress * target);
    counter.textContent = `${value}+`;
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      counter.textContent = `${target}+`;
    }
  }

  requestAnimationFrame(update);
}

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollProgress = (scrollTop / pageHeight) * 100;
  progressLine.style.width = `${scrollProgress}%`;

  if (timeline && timelineProgress) {
    const rect = timeline.getBoundingClientRect();
    const start = window.innerHeight * 0.9;
    const end = window.innerHeight * 0.25;
    const progress = (start - rect.top) / (start - end);
    const clamped = Math.max(0, Math.min(progress, 1));
    timelineProgress.style.width = `${clamped * 100}%`;
  }

  parallaxSections.forEach((section) => {
    if (window.innerWidth > 760) {
      const yPos = scrollTop * 0.18;
      section.style.backgroundPosition = `center calc(50% + ${yPos}px)`;
    }
  });
});

menuToggle?.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const selected = btn.dataset.filter;
    projectCards.forEach((card) => {
      const category = card.dataset.category;
      const match = selected === "all" || selected === category;
      card.classList.toggle("hidden", !match);
    });
  });
});

const form = document.querySelector(".contact-form");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const submitButton = form.querySelector("button");
  const previous = submitButton.textContent;
  submitButton.textContent = "Submitted";
  submitButton.disabled = true;

  setTimeout(() => {
    form.reset();
    submitButton.textContent = previous;
    submitButton.disabled = false;
  }, 1400);
});
