// Image slider for Home page
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}

if (slides.length > 0) {
  showSlide(currentSlide);
  prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  });
  nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  });
}

// Form validation for Contact page
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const formMessage = document.getElementById('formMessage');
    let valid = true;
    let msg = '';
    if (name.length < 2) {
      valid = false;
      msg = 'Please enter a valid name.';
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      valid = false;
      msg = 'Please enter a valid email address.';
    } else if (message.length < 5) {
      valid = false;
      msg = 'Message should be at least 5 characters.';
    }
    if (valid) {
      formMessage.style.color = 'green';
      formMessage.textContent = 'Thank you for contacting us!';
      contactForm.reset();
    } else {
      formMessage.style.color = 'red';
      formMessage.textContent = msg;
    }
  });
}
