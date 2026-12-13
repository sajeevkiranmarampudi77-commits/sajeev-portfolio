(() => {
  const root = document.documentElement;
  const header = document.getElementById("site-header");
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const goUpBtn = document.getElementById("go-up-btn");
  const toast = document.getElementById("toast");
  const resumeDialog = document.getElementById("resume-dialog");
  const closeResumeBtn = document.getElementById("close-resume-btn");
  const printResumeBtn = document.getElementById("print-resume-btn");
  const accordionBtn = document.getElementById("lab-accordion-btn");
  const accordionPanel = document.getElementById("lab-accordion-panel");

  // 1. Theme Persistence (defaults to reference Ice-Blue light theme)
  const STORAGE_KEY = "sajeev-portfolio-theme";
  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_KEY, next);
  });

  // 2. Mobile Navigation Drawer
  const setMobileMenu = (open) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.hidden = !open;
  };

  menuToggle?.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    setMobileMenu(!isExpanded);
  });

  mobileMenu?.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => setMobileMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMobileMenu(false);
    }
  });

  // 3. Scroll Header State & Go-Up Button
  const handleScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y > 12);
    goUpBtn?.classList.toggle("visible", y > 320);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  goUpBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 4. Active Nav Link Highlighting on Scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll("[data-section]");

  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === id);
    });
  };

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // 5. Scroll Reveal Animations
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // 6. Hands-On Lab Focus Accordion
  accordionBtn?.addEventListener("click", () => {
    if (!accordionPanel) return;
    const expanded = accordionBtn.getAttribute("aria-expanded") === "true";
    const next = !expanded;
    accordionBtn.setAttribute("aria-expanded", String(next));
    accordionPanel.hidden = !next;
    const icon = accordionBtn.querySelector(".accordion-icon");
    if (icon) icon.textContent = next ? "−" : "+";
  });

  // 7. Copy to Clipboard with Toast
  let toastTimer = null;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  };

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast("Copy unavailable — please select text manually");
      }
    });
  });

  // 8. Interactive Resume Modal
  document.querySelectorAll("[data-open-resume]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (resumeDialog && typeof resumeDialog.showModal === "function") {
        resumeDialog.showModal();
      }
    });
  });

  closeResumeBtn?.addEventListener("click", () => {
    resumeDialog?.close();
  });

  resumeDialog?.addEventListener("click", (event) => {
    if (event.target === resumeDialog) {
      resumeDialog.close();
    }
  });

  printResumeBtn?.addEventListener("click", () => {
    window.print();
  });
})();
