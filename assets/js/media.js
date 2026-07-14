/* =====================================================
   EAGLOPEN — Media Center interactions
   Gallery filtering, photo lightbox, reserved video
   slots, and anchor-rail highlighting.
   ===================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ===== GALLERY CATEGORY FILTERS ===== */
  const filterButtons = document.querySelectorAll(".media-filter");
  const photos = document.querySelectorAll("[data-gallery] .media-photo");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((other) => {
        const isActive = other === btn;
        other.classList.toggle("is-active", isActive);
        other.setAttribute("aria-pressed", String(isActive));
      });

      photos.forEach((photo) => {
        const matches =
          filter === "all" || photo.dataset.category === filter;
        photo.classList.toggle("is-hidden", !matches);
      });
    });
  });

  /* ===== PHOTO LIGHTBOX ===== */
  const lightbox = document.querySelector(".media-lightbox");
  const lightboxImg = lightbox?.querySelector("img");
  const lightboxCaption = lightbox?.querySelector("figcaption");
  const lightboxClose = lightbox?.querySelector(".media-lightbox-close");
  let lastFocusedTrigger = null;

  const openLightbox = (img, captionText) => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt || "";
    if (lightboxCaption) lightboxCaption.textContent = captionText || img.alt || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => lightbox.classList.add("is-open"));
    lightboxClose?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    const finish = () => {
      lightbox.hidden = true;
    };
    if (prefersReducedMotion) finish();
    else setTimeout(finish, 350);
    lastFocusedTrigger?.focus();
  };

  document.querySelectorAll(".media-photo-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const img = trigger.querySelector("img");
      if (!img) return;
      const caption = trigger
        .closest(".media-photo")
        ?.querySelector("figcaption")
        ?.textContent.trim();
      lastFocusedTrigger = trigger;
      openLightbox(img, caption);
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
  });

  /* ===== RESERVED VIDEO SLOTS =====
     Slots with .is-awaiting have no YouTube ID yet.
     Their play button politely explains instead of failing. */
  document.querySelectorAll(".yt-lite.is-awaiting").forEach((slot) => {
    const playBtn = slot.querySelector(".yt-lite-play");
    if (!playBtn) return;
    playBtn.setAttribute("aria-disabled", "true");
    playBtn.title = "Video coming soon";
    playBtn.addEventListener(
      "click",
      (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
      },
      true
    );
  });

  /* ===== ANCHOR RAIL — highlight the section in view ===== */
  const railLinks = document.querySelectorAll(".media-rail-track a[href^='#']");
  const sections = [];

  railLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section) sections.push({ link, section });
  });

  if (sections.length && "IntersectionObserver" in window) {
    const railObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const match = sections.find((s) => s.section === entry.target);
          if (!match) return;
          if (entry.isIntersecting) {
            railLinks.forEach((l) => l.classList.remove("is-current"));
            match.link.classList.add("is-current");
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    sections.forEach(({ section }) => railObserver.observe(section));
  }
});
// FABLE 5: I FINISHED THIS FILE
