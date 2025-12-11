// Dynamic year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Navbar scroll effect
const nav = document.querySelector(".custom-navbar");
if (nav) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  });
}

// Fade-in animation for sections
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".fade-section").forEach((section) => {
  observer.observe(section);
});

// Testimonials Carousel
const testimonialsScroll = document.getElementById("testimonialsScroll");
const prevBtn = document.querySelector(".testimonial-prev");
const nextBtn = document.querySelector(".testimonial-next");

if (testimonialsScroll && prevBtn && nextBtn) {
  const scrollAmount = 420; // pixels to scroll (card width + gap)
  
  nextBtn.addEventListener("click", () => {
    testimonialsScroll.scrollBy({
      left: scrollAmount,
      behavior: "smooth"
    });
  });
  
  prevBtn.addEventListener("click", () => {
    testimonialsScroll.scrollBy({
      left: -scrollAmount,
      behavior: "smooth"
    });
  });
  
  // Hide/show arrows based on scroll position
  const updateArrows = () => {
    const maxScroll = testimonialsScroll.scrollWidth - testimonialsScroll.clientWidth;
    if (testimonialsScroll.scrollLeft <= 10) {
      prevBtn.style.opacity = "0.5";
      prevBtn.style.pointerEvents = "auto";
      prevBtn.style.cursor = "not-allowed";
    } else {
      prevBtn.style.opacity = "1";
      prevBtn.style.pointerEvents = "auto";
      prevBtn.style.cursor = "pointer";
    }
    if (testimonialsScroll.scrollLeft >= maxScroll - 10) {
      nextBtn.style.opacity = "0.5";
      nextBtn.style.pointerEvents = "auto";
      nextBtn.style.cursor = "not-allowed";
    } else {
      nextBtn.style.opacity = "1";
      nextBtn.style.pointerEvents = "auto";
      nextBtn.style.cursor = "pointer";
    }
  };
  
  // Initialize arrows on load
  window.addEventListener("load", () => {
    setTimeout(updateArrows, 100);
  });
  
  testimonialsScroll.addEventListener("scroll", updateArrows);
  updateArrows();
}

// Culinary Images Carousel
const culinaryImagesScroll = document.getElementById("culinaryImagesScroll");
const culinaryPrevBtn = document.querySelector(".culinary-prev");
const culinaryNextBtn = document.querySelector(".culinary-next");

if (culinaryImagesScroll && culinaryPrevBtn && culinaryNextBtn) {
  const scrollAmount = 520; // pixels to scroll
  
  culinaryNextBtn.addEventListener("click", () => {
    culinaryImagesScroll.scrollBy({
      left: scrollAmount,
      behavior: "smooth"
    });
  });
  
  culinaryPrevBtn.addEventListener("click", () => {
    culinaryImagesScroll.scrollBy({
      left: -scrollAmount,
      behavior: "smooth"
    });
  });
  
  // Hide/show arrows based on scroll position
  const updateCulinaryArrows = () => {
    const maxScroll = culinaryImagesScroll.scrollWidth - culinaryImagesScroll.clientWidth;
    culinaryPrevBtn.style.opacity = culinaryImagesScroll.scrollLeft > 0 ? "1" : "0.5";
    culinaryNextBtn.style.opacity = culinaryImagesScroll.scrollLeft < maxScroll - 10 ? "1" : "0.5";
  };
  
  culinaryImagesScroll.addEventListener("scroll", updateCulinaryArrows);
  updateCulinaryArrows();
}