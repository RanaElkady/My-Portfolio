  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = [...navLinks].map(link =>
    document.querySelector(link.getAttribute("href"))
  );

  function setActiveLink() {
    let currentSection = null;

    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 150 && rect.bottom > 150) {
        currentSection = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${currentSection}`
      );
    });
  }

  window.addEventListener("scroll", setActiveLink);
  window.addEventListener("load", setActiveLink);



  //sliderrrrrrr
document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.getElementById("testimonials-carousel");
  const cards = document.querySelectorAll(".testimonial-card");
  const indicators = document.querySelectorAll(".carousel-indicator");
  const nextBtn = document.getElementById("next-testimonial");
  const prevBtn = document.getElementById("prev-testimonial");

  let currentIndex = 0;

  function getCardsPerView() {
    if (window.innerWidth >= 1024) return 3; 
    if (window.innerWidth >= 640) return 2;
    return 1;
  }

  function getMaxIndex() {
    return cards.length - getCardsPerView();
  }

  function updateIndicators() {
    indicators.forEach((dot, i) => {
      if (i === currentIndex) {
        dot.classList.add("bg-white");
        dot.classList.remove("bg-slate-400", "dark:bg-slate-600");
        dot.setAttribute("aria-selected", "true");
      } else {
        dot.classList.remove("bg-white");
        dot.classList.add("bg-slate-400", "dark:bg-slate-600");
        dot.setAttribute("aria-selected", "false");
      }
    });
  }

  function updateCarousel() {
    const cardWidth = cards[0].offsetWidth;
    const maxIndex = getMaxIndex();

    // loop
    if (currentIndex > maxIndex) currentIndex = 0;
    if (currentIndex < 0) currentIndex = maxIndex;

    carousel.style.transform = `translateX(${currentIndex * cardWidth}px)`;

    updateIndicators();
  }

  // Next
  nextBtn.addEventListener("click", () => {
    currentIndex++;
    updateCarousel();
  });

  // Prev
  prevBtn.addEventListener("click", () => {
    currentIndex--;
    updateCarousel();
  });

  // Dots click
  indicators.forEach((dot) => {
    dot.addEventListener("click", () => {
      currentIndex = parseInt(dot.dataset.index);
      updateCarousel();
    });
  });

  window.addEventListener("resize", updateCarousel);

  updateCarousel();
});




document.addEventListener("DOMContentLoaded", () => {
  const filters = document.querySelectorAll(".portfolio-filter");
  const items = document.querySelectorAll(".portfolio-item");
  const title = document.getElementById("portfolio-title");

  function setActiveFilter(activeBtn) {
    filters.forEach(btn => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });

    activeBtn.classList.add("active");
    activeBtn.setAttribute("aria-pressed", "true");
  }

  function filterItems(category) {
  items.forEach(item => {
    item.classList.remove("is-visible");
  });

  setTimeout(() => {
    items.forEach(item => {
      if (category === "all" || item.dataset.category === category) {
        item.style.display = "block";

        requestAnimationFrame(() => {
          item.classList.add("is-visible");
        });
      } else {
        item.style.display = "none";
      }
    });
  }, 500); 

  const titleTop = title.getBoundingClientRect().top + window.scrollY;

  window.scrollTo({
    top: titleTop - 40,
    behavior: "instant"
  });
}



  filters.forEach(btn => {
    btn.addEventListener("click", () => {
      setActiveFilter(btn);
      filterItems(btn.dataset.filter);
    });
  });

  setActiveFilter(filters[0]);
  filterItems("all");
});



document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("theme-toggle-button");
  const html = document.documentElement;

  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    html.classList.add("dark");
    toggleBtn.setAttribute("aria-pressed", "true");
  } else {
    html.classList.remove("dark");
    toggleBtn.setAttribute("aria-pressed", "false");
  }

  toggleBtn.addEventListener("click", () => {
    const isDark = html.classList.toggle("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");
    toggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
  });
});



document.addEventListener("DOMContentLoaded", () => {
  const scrollBtn = document.getElementById("scroll-to-top");
  const heroSection = document.getElementById("hero-section");

  if (!scrollBtn || !heroSection) return;

  function toggleScrollButton() {
    const heroBottom = heroSection.getBoundingClientRect().bottom;

    if (heroBottom <= 50) { 
      scrollBtn.classList.remove("opacity-0", "invisible");
      scrollBtn.classList.add("opacity-100", "visible");
    } else {
      scrollBtn.classList.add("opacity-0", "invisible");
      scrollBtn.classList.remove("opacity-100", "visible");
    }
  }

  window.addEventListener("scroll", toggleScrollButton, { passive: true });
  toggleScrollButton();

  scrollBtn.addEventListener("click", () => {
    heroSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});




document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("settings-sidebar");
  const toggleBtn = document.getElementById("settings-toggle");
  const closeBtn = document.getElementById("close-settings");

  toggleBtn.addEventListener("click", () => {
    const isOpen = sidebar.classList.contains("translate-x-0");

    if (isOpen) {
      sidebar.classList.replace("translate-x-0", "translate-x-full");
      toggleBtn.style.transform = "translateY(-50%) translateX(0)";
      toggleBtn.setAttribute("aria-expanded", "false");
    } else {
      sidebar.classList.replace("translate-x-full", "translate-x-0");
      toggleBtn.style.transform = "translateY(-50%) translateX(-20rem)"; 
      toggleBtn.setAttribute("aria-expanded", "true");
    }
  });

  closeBtn.addEventListener("click", () => {
    sidebar.classList.replace("translate-x-0", "translate-x-full");
    toggleBtn.style.transform = "translateY(-50%) translateX(0)";
    toggleBtn.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("click", (e) => {
    if (
      !sidebar.contains(e.target) &&
      !toggleBtn.contains(e.target) &&
      sidebar.classList.contains("translate-x-0")
    ) {
      sidebar.classList.replace("translate-x-0", "translate-x-full");
      toggleBtn.style.transform = "translateY(-50%) translateX(0)";
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const fontButtons = document.querySelectorAll(".font-option");

  fontButtons.forEach(btn => {
    if (btn.dataset.font === "tajawal") {
      btn.classList.add("active");
      btn.setAttribute("aria-checked", "true");
      document.body.style.fontFamily = "'Tajawal', sans-serif";
    } else {
      btn.classList.remove("active");
      btn.setAttribute("aria-checked", "false");
    }
  });

  fontButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      fontButtons.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-checked", "false");
      });

      btn.classList.add("active");
      btn.setAttribute("aria-checked", "true");

      const font = btn.dataset.font;
      switch (font) {
        case "alexandria":
          document.body.style.fontFamily = "'Alexandria', sans-serif";
          break;
        case "tajawal":
          document.body.style.fontFamily = "'Tajawal', sans-serif";
          break;
        case "cairo":
          document.body.style.fontFamily = "'Cairo', sans-serif";
          break;
      }
    });
  });
});


//theme color
document.addEventListener("DOMContentLoaded", () => {
  const themeColorsGrid = document.getElementById("theme-colors-grid");
  const resetBtn = document.getElementById("reset-settings");
  const filters = document.querySelectorAll(".portfolio-filter");

  const themeColors = [
    { name: "red", color: "#F0434D", light: "#F77D85" },
    { name: "orange", color: "#FF6B2E", light: "#FFA277" },
    { name: "yellow", color: "#FFD700", light: "#FFE680" },
    { name: "green", color: "#22C55E", light: "#86EFAC" },
    { name: "purple", color: "#7C3AED", light: "#C4B5FD" }
  ];

  const defaultThemeName = "purple";
  const defaultTheme = themeColors.find(t => t.name === defaultThemeName);
  const defaultFont = "tajawal";

  function applyTheme(theme) {
    document.documentElement.style.setProperty("--color-primary", theme.color);
    document.documentElement.style.setProperty("--color-secondary", theme.light);
    document.documentElement.style.setProperty("--color-accent", theme.color);

    // تغيير لون الـ active tab في الـ portfolio
    const activeTab = document.querySelector(".portfolio-filter.active");
    if (activeTab) {
      activeTab.style.backgroundColor = theme.color;
      activeTab.style.color = "#fff";
    }

    localStorage.setItem("theme-color", theme.name);
  }

  function setActiveThemeButton(activeBtn) {
    themeColorsGrid.querySelectorAll("button").forEach(btn => {
      btn.classList.remove("active");
      btn.setAttribute("aria-checked", "false");
    });
    activeBtn.classList.add("active");
    activeBtn.setAttribute("aria-checked", "true");
  }

  themeColors.forEach(theme => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.style.backgroundColor = theme.color;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", "false");

    const savedThemeName = localStorage.getItem("theme-color") || defaultThemeName;
    if (theme.name === savedThemeName) {
      setActiveThemeButton(btn);
      applyTheme(theme);
    }

    btn.addEventListener("click", () => {
      setActiveThemeButton(btn);
      applyTheme(theme);
    });

    themeColorsGrid.appendChild(btn);
  });

  filters.forEach(btn => {
    btn.addEventListener("click", () => {
      filters.forEach(b => {
        b.style.backgroundColor = "";
        b.style.color = "";
      });
      btn.classList.add("active");
      const currentThemeName = localStorage.getItem("theme-color") || defaultThemeName;
      const currentTheme = themeColors.find(t => t.name === currentThemeName);
      btn.style.backgroundColor = currentTheme.color;
      btn.style.color = "#fff";
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      applyTheme(defaultTheme);

      themeColorsGrid.querySelectorAll("button").forEach(btn => {
        if (btn.style.backgroundColor.toUpperCase() === defaultTheme.color.toUpperCase()) {
          setActiveThemeButton(btn);
        } else {
          btn.classList.remove("active");
          btn.setAttribute("aria-checked", "false");
        }
      });

      const fontButtons = document.querySelectorAll(".font-option");
      fontButtons.forEach(btn => {
        if (btn.dataset.font === defaultFont) {
          btn.classList.add("active");
          btn.setAttribute("aria-checked", "true");
          document.body.style.fontFamily = "'Tajawal', sans-serif";
        } else {
          btn.classList.remove("active");
          btn.setAttribute("aria-checked", "false");
        }
      });

      filters.forEach(tab => {
        tab.style.backgroundColor = "";
        tab.style.color = "";
      });
      const activeTab = document.querySelector(".portfolio-filter.active");
      if (activeTab) {
        activeTab.style.backgroundColor = defaultTheme.color;
        activeTab.style.color = "#fff";
      }

      localStorage.removeItem("theme-color");
      localStorage.removeItem("font");
    });
  }
});





