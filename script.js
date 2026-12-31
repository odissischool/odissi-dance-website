// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

// Footer year
const yearElement = document.getElementById("currentYear");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Simple testimonial slider. Replace these sample statements with real feedback.
const testimonials = [
  {
    text: "The practice of Odissi brings together movement, music and expression in a beautiful way.",
    name: "A student of Odissi"
  },
  {
    text: "Learning the gestures and rhythm has helped me appreciate the depth of this classical dance form.",
    name: "Odissi learner"
  },
  {
    text: "Every practice session is an opportunity to learn, improve and enjoy the art of dance.",
    name: "Dance student"
  }
];

let testimonialIndex = 0;
const testimonialText = document.getElementById("testimonialText");
const testimonialName = document.getElementById("testimonialName");
const testimonialCount = document.getElementById("testimonialCount");

function showTestimonial(index) {
  testimonialIndex = (index + testimonials.length) % testimonials.length;
  if (testimonialText) testimonialText.textContent = testimonials[testimonialIndex].text;
  if (testimonialName) testimonialName.textContent = testimonials[testimonialIndex].name;
  if (testimonialCount) testimonialCount.textContent = `${testimonialIndex + 1} / ${testimonials.length}`;
}

document.getElementById("prevTestimonial")?.addEventListener("click", () => {
  showTestimonial(testimonialIndex - 1);
});
document.getElementById("nextTestimonial")?.addEventListener("click", () => {
  showTestimonial(testimonialIndex + 1);
});
