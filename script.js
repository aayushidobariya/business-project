// Scroll animation
const faders = document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {
  faders.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      el.classList.add('show');
    }
  });
});

// Dark mode toggle
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}