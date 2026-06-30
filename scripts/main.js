feather.replace({ width: 16, height: 16, stroke: "black" });

// Carousel
function initCarousel(wrapper) {
  const track = wrapper.querySelector(".js-track");
  const prevBtn = wrapper.querySelector(".js-prev");
  const nextBtn = wrapper.querySelector(".js-next");

  const originalSlides = Array.from(track.querySelectorAll(".card-slide"));
  const totalOriginal = originalSlides.length;
  let currentIndex = 0;
  let isAnimating = false;

  function getVisibleCount() {
    const w = window.innerWidth;
    if (w >= 768) return 4;
    if (w >= 576) return 2;
    return 1;
  }

  function getSlideWidth() {
    return track.parentElement.offsetWidth / getVisibleCount();
  }

  function setupClones() {
    track.querySelectorAll(".clone").forEach((c) => c.remove());
    const visibleCount = getVisibleCount();

    for (let i = totalOriginal - 1; i >= totalOriginal - visibleCount; i--) {
      const clone = originalSlides[i].cloneNode(true);
      clone.classList.add("clone");
      track.prepend(clone);
    }
    for (let i = 0; i < visibleCount; i++) {
      const clone = originalSlides[i].cloneNode(true);
      clone.classList.add("clone");
      track.append(clone);
    }

    feather.replace({ width: 16, height: 16, stroke: "black" });
  }

  function getOffset(index) {
    return (index + getVisibleCount()) * getSlideWidth();
  }

  function setPosition(index, animate) {
    track.style.transition = animate
      ? "transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
      : "none";
    track.style.transform = `translateX(-${getOffset(index)}px)`;
  }

  function goTo(index, animate = true) {
    if (isAnimating) return;
    isAnimating = true;
    currentIndex = index;
    setPosition(currentIndex, animate);
    if (!animate) isAnimating = false;
  }

  track.addEventListener("transitionend", () => {
    if (currentIndex >= totalOriginal) {
      currentIndex -= totalOriginal;
      setPosition(currentIndex, false);
    } else if (currentIndex < 0) {
      currentIndex += totalOriginal;
      setPosition(currentIndex, false);
    }
    isAnimating = false;
  });

  prevBtn.addEventListener("click", () => {
    if (!isAnimating) goTo(currentIndex - 1);
  });
  nextBtn.addEventListener("click", () => {
    if (!isAnimating) goTo(currentIndex + 1);
  });

  function init() {
    setupClones();
    setPosition(0, false);
    isAnimating = false;
  }

  window.addEventListener("resize", () => {
    currentIndex = 0;
    init();
  });

  init();
}

// Init all carousels
document.querySelectorAll(".js-carousel").forEach(initCarousel);

// targets focused carousel or first
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    const focused = document.querySelector(".js-carousel:hover");
    if (focused) {
      const btn = focused.querySelector(
        e.key === "ArrowRight" ? ".js-next" : ".js-prev",
      );
      btn?.click();
    }
  }
});

// after DOM Loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialise feather icons after DOM is ready
  feather.replace();

  const scrollBtn = document.getElementById("btn-scroll-top");
  const rect = document.getElementById("progress-rect");

  // Hardcoded length for square path: Top(36) + Right(36) + Bottom(36) + Left(36) = 144
  const length = 144;
  rect.style.strokeDasharray = length;
  rect.style.strokeDashoffset = length;

  window.addEventListener("scroll", function () {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollFraction = docHeight > 0 ? scrollTop / docHeight : 0;

    // Show button only after scrolling a little
    if (scrollTop > 40) {
      scrollBtn.classList.add("visible");
    } else {
      scrollBtn.classList.remove("visible");
    }

    // Update the SVG rect stroke based on scroll progress
    const offset = length - scrollFraction * length;
    rect.style.strokeDashoffset = offset;
  });

  // Clicking the circle scrolls back to top
  scrollBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

// Accordion: one open at a time + chevron direction
document
  .querySelectorAll('#contents .list-group-item > a[data-bs-toggle="collapse"]')
  .forEach((trigger) => {
    trigger.addEventListener("click", function () {
      const currentTarget = this.getAttribute("href");

      // Close all other open sections
      document
        .querySelectorAll(
          '#contents .list-group-item > a[data-bs-toggle="collapse"]',
        )
        .forEach((otherTrigger) => {
          const otherTarget = otherTrigger.getAttribute("href");
          if (otherTarget !== currentTarget) {
            const otherCollapse = document.querySelector(otherTarget);
            if (otherCollapse && otherCollapse.classList.contains("show")) {
              const bsCollapse = bootstrap.Collapse.getInstance(otherCollapse);
              if (bsCollapse) bsCollapse.hide();
              otherTrigger.setAttribute("aria-expanded", "false");
            }
          }
        });
    });
  });
