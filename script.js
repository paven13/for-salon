/**
 * SHYN Signature Salon
 * 1. Full-screen mobile menu open/close (with focus management)
 * 2. Reduced-motion handling for hero video
 * 3. Menu & Pricing Men / Women tabs
 * 4. Gallery hover/tap preview & Lightbox with Esc / close button
 * 5. Live Open now / Closed badge (9 AM - 9 PM, Mon - Sun)
 * 6. Fade-up on scroll (0.6s, 24px)
 * 7. Hide mobile bottom bar while hero buttons are visible
 */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. Full-Screen Mobile Menu
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const navClose = document.getElementById("nav-close");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-menu a");

  function setMenuOpen(open) {
    if (!mobileMenu || !navToggle) return;
    if (!open && mobileMenu.contains(document.activeElement)) {
      navToggle.focus();
    }
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open && navClose) {
      navClose.focus();
    }
  }

  if (navToggle) {
    navToggle.addEventListener("click", () => setMenuOpen(true));
  }

  if (navClose) {
    navClose.addEventListener("click", () => setMenuOpen(false));
  }

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  /* ------------------------------------------------------------------------
     2. Hero Video: Pause & Show Poster for prefers-reduced-motion
     ------------------------------------------------------------------------ */
  const heroVideo = document.getElementById("hero-video");
  if (heroVideo && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroVideo.removeAttribute("autoplay");
    heroVideo.pause();
  }

  /* ------------------------------------------------------------------------
     3. Menu & Pricing Tabs (Men / Women)
     ------------------------------------------------------------------------ */
  const menuTabs = document.querySelectorAll("[data-menu-tab]");
  const panelMen = document.getElementById("panel-men");
  const panelWomen = document.getElementById("panel-women");

  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-menu-tab");
      menuTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      if (panelMen && panelWomen) {
        const showMen = target === "men";
        panelMen.hidden = !showMen;
        panelMen.classList.toggle("is-active", showMen);
        panelWomen.hidden = showMen;
        panelWomen.classList.toggle("is-active", !showMen);
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Gallery Video Hover/Tap Preview & Lightbox
     ------------------------------------------------------------------------ */
  const galleryTiles = document.querySelectorAll(".gallery-tile");
  const lightbox = document.getElementById("video-lightbox");
  const lightboxVideo = document.getElementById("lightbox-video");
  const lightboxClose = document.getElementById("lightbox-close");
  let lastFocusedTile = null;

  function openLightbox(src, poster, triggerEl) {
    if (!lightbox || !lightboxVideo) return;
    lastFocusedTile = triggerEl || null;
    lightboxVideo.src = src;
    if (poster) lightboxVideo.poster = poster;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxVideo.play().catch(() => {});
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightboxVideo) return;
    if (lightbox.contains(document.activeElement) && lastFocusedTile) {
      lastFocusedTile.focus();
    }
    lightboxVideo.pause();
    lightboxVideo.removeAttribute("src");
    lightboxVideo.load();
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  galleryTiles.forEach((tile) => {
    const vid = tile.querySelector("video");
    const src = tile.getAttribute("data-video-src");
    const poster = tile.getAttribute("data-video-poster");

    if (vid) {
      tile.addEventListener("mouseenter", () => {
        vid.play().catch(() => {});
      });
      tile.addEventListener("mouseleave", () => {
        vid.pause();
        vid.currentTime = 0;
      });
    }

    tile.addEventListener("click", () => {
      if (src) openLightbox(src, poster, tile);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox?.classList.contains("is-open")) {
      closeLightbox();
    }
  });

  /* ------------------------------------------------------------------------
     5. Live Open now / Closed Badge (9 AM - 9 PM, Monday - Sunday)
     ------------------------------------------------------------------------ */
  const statusBadge = document.getElementById("status-badge");

  function updateStatusBadge() {
    if (!statusBadge) return;
    const hour = new Date().getHours();
    const isOpen = hour >= 9 && hour < 21;
    const textEl = statusBadge.querySelector(".status-badge__text");

    statusBadge.classList.toggle("is-open", isOpen);
    statusBadge.classList.toggle("is-closed", !isOpen);
    if (textEl) {
      textEl.textContent = isOpen ? "Open now" : "Closed";
    }
  }

  updateStatusBadge();
  setInterval(updateStatusBadge, 60000);

  /* ------------------------------------------------------------------------
     6. Fade-up on Scroll (0.6s, 24px)
     ------------------------------------------------------------------------ */
  const fadeEls = document.querySelectorAll(".fade-up");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    fadeEls.forEach((el) => observer.observe(el));
  } else {
    fadeEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     7. Hide Mobile Bottom Bar while Hero Buttons are Visible
     ------------------------------------------------------------------------ */
  const mobileBar = document.querySelector(".mobile-bar");
  const heroActions = document.querySelector(".hero__actions");

  if (mobileBar && heroActions && "IntersectionObserver" in window) {
    const barObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          mobileBar.classList.toggle("is-hidden", entry.isIntersecting);
        });
      },
      { threshold: 0.1 }
    );
    barObserver.observe(heroActions);
  }
});
