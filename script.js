// نمایش سال جاری در فوتر
document.getElementById("year").textContent = new Date().getFullYear();

// بستن منوی موبایل بعد از کلیک روی هر لینک
const navLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.getElementById("mainNav");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navbarCollapse.classList.contains("show")) {
      const bsCollapse = new bootstrap.Collapse(navbarCollapse);
      bsCollapse.hide();
    }
  });
});

// هایلایت لینک فعال هنگام اسکرول
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// انیمیشن پر شدن نوار مهارت‌ها هنگام ورود به دید
const progressBars = document.querySelectorAll(".progress-bar[data-width]");

const progressObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = bar.getAttribute("data-width") + "%";
        observer.unobserve(bar);
      }
    });
  },
  { threshold: 0.4 }
);

progressBars.forEach((bar) => progressObserver.observe(bar));
