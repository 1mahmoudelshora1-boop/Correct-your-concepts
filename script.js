function openTopic(url) {
  window.location.href = url;
}
// ==== Toggle menu للهواتف ====
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// ==== Dropdown للهواتف ====
const dropdowns = document.querySelectorAll('.dropdown > a');

dropdowns.forEach(drop => {
  drop.addEventListener('click', function(e){
    if(window.innerWidth <= 768){
      e.preventDefault(); // منع الانتقال عند الضغط
      this.parentElement.classList.toggle('active');
    }
  });
});
