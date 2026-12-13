/**
 * HANSAI MARINE ENGINEERING
 * Framer Motion (Vanilla JS Engine via motion@11 ESM) Animations Module
 *
 * Implements subtle, corporate-grade maritime motion:
 * - Hero staggered entrance
 * - Scroll-triggered section & card reveals
 * - Scroll-linked hero depth & progress indicator
 * - Interactive card hover micro-transitions
 * - Mobile menu & page transitions
 */

let motionLib = null;

async function loadFramerMotion() {
  if (motionLib) return motionLib;
  try {
    motionLib = await import("https://cdn.jsdelivr.net/npm/motion@11.15.0/+esm");
    return motionLib;
  } catch (err) {
    // Graceful fallback if viewed in an offline environment
    return null;
  }
}

export async function initAnimations() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const motion = prefersReducedMotion ? null : await loadFramerMotion();

  // 1. Page Scroll Progress Indicator
  const progressBar = document.getElementById("page-scroll-progress");
  if (motion && progressBar && typeof motion.scroll === "function") {
    try {
      motion.scroll(
        motion.animate(progressBar, {
          transform: ["scaleX(0)", "scaleX(1)"]
        })
      );
    } catch {
      // Fallback handled silently
    }
  }

  // 2. Hero Entrance Stagger Animation
  const heroItems = document.querySelectorAll("[data-hero-animate]");
  if (heroItems.length > 0) {
    if (motion && typeof motion.animate === "function") {
      try {
        motion.animate(
          heroItems,
          {
            opacity: [0, 1],
            y: [24, 0]
          },
          {
            duration: 0.72,
            delay: typeof motion.stagger === "function" ? motion.stagger(0.09, { start: 0.08 }) : 0.08,
            ease: [0.22, 1, 0.36, 1]
          }
        );
      } catch {
        heroItems.forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "none";
        });
      }
    } else {
      heroItems.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
    }
  }

  // 3. Subtle Hero Background Parallax on Scroll
  const heroBg = document.querySelector("[data-hero-parallax]");
  if (motion && heroBg && typeof motion.scroll === "function") {
    try {
      motion.scroll(
        motion.animate(heroBg, {
          transform: ["scale(1) translateY(0px)", "scale(1.08) translateY(36px)"]
        }),
        {
          target: heroBg.closest("section") || document.body,
          offset: ["start start", "end start"]
        }
      );
    } catch {
      // Non-critical enhancement
    }
  }

  // 4. Scroll-Triggered Section & Card Reveals
  const revealTargets = Array.from(document.querySelectorAll("[data-reveal]"));
  if (revealTargets.length > 0 && !prefersReducedMotion) {
    const revealed = new WeakSet();
    const revealElement = (el) => {
      if (!el || revealed.has(el)) return;
      revealed.add(el);
      const delay = parseFloat(el.dataset.revealDelay || "0");

      if (motion && typeof motion.animate === "function") {
        try {
          const anim = motion.animate(
            el,
            {
              opacity: [0, 1],
              y: [20, 0]
            },
            {
              duration: 0.6,
              delay,
              ease: [0.22, 1, 0.36, 1]
            }
          );
          if (anim && anim.finished && typeof anim.finished.then === "function") {
            anim.finished.then(() => {
              el.style.opacity = "1";
            });
          } else {
            setTimeout(() => {
              el.style.opacity = "1";
            }, (delay + 0.65) * 1000);
          }
          return;
        } catch {
          // Fall through to CSS reveal
        }
      }
      el.style.transition = `opacity 0.55s ease ${delay}s, transform 0.55s ease ${delay}s`;
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    };

    if (motion && typeof motion.inView === "function") {
      revealTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          // Already visible on initial load: animate immediately
          revealElement(el);
        } else {
          el.style.opacity = "0";
        }
      });

      try {
        motion.inView(
          revealTargets,
          (arg) => {
            const el = arg && arg.target ? arg.target : arg;
            revealElement(el);
          },
          { amount: 0.1 }
        );
      } catch {
        revealTargets.forEach((el) => {
          el.style.opacity = "1";
        });
      }
    } else if ("IntersectionObserver" in window) {
      revealTargets.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(18px)";
      });
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealElement(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealTargets.forEach((el) => io.observe(el));
    }
  }

  // 5. Card Hover Elevation via Framer Motion
  const hoverCards = document.querySelectorAll("[data-motion-card]");
  if (motion && typeof motion.animate === "function" && hoverCards.length > 0) {
    hoverCards.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        try {
          motion.animate(card, { y: -4 }, { duration: 0.24, ease: "easeOut" });
        } catch {}
      });
      card.addEventListener("mouseleave", () => {
        try {
          motion.animate(card, { y: 0 }, { duration: 0.24, ease: "easeOut" });
        } catch {}
      });
    });
  }
}

export async function animateMobileDrawer(drawer, isOpen) {
  if (!drawer) return;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const motion = prefersReducedMotion ? null : await loadFramerMotion();

  if (isOpen) {
    drawer.classList.remove("hidden");
    if (motion && typeof motion.animate === "function") {
      try {
        motion.animate(
          drawer,
          { opacity: [0, 1], y: [-12, 0] },
          { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
        );
        const links = drawer.querySelectorAll("a");
        if (links.length) {
          motion.animate(
            links,
            { opacity: [0, 1], x: [-10, 0] },
            { duration: 0.24, delay: typeof motion.stagger === "function" ? motion.stagger(0.035) : 0.03 }
          );
        }
      } catch {}
    }
  } else {
    if (motion && typeof motion.animate === "function") {
      try {
        await motion.animate(drawer, { opacity: [1, 0], y: [0, -8] }, { duration: 0.2 }).finished;
      } catch {}
    }
    drawer.classList.add("hidden");
  }
}

export async function animateModalOpen(modalEl) {
  if (!modalEl) return;
  const motion = await loadFramerMotion();
  if (motion && typeof motion.animate === "function") {
    try {
      motion.animate(modalEl, { opacity: [0, 1], scale: [0.97, 1] }, { duration: 0.25, ease: [0.22, 1, 0.36, 1] });
    } catch {}
  }
}
