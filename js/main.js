// ── CAROUSEL ──
(function () {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.carousel-dots span');
  if (!slides.length) return;

  let current = 0;
  let timer;

  function goTo(n) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startTimer() {
    timer = setInterval(next, 4000);
  }

  function resetTimer() {
    clearInterval(timer);
    startTimer();
  }

  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');
  if (prevBtn) prevBtn.addEventListener('click', function () { prev(); resetTimer(); });
  if (nextBtn) nextBtn.addEventListener('click', function () { next(); resetTimer(); });

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () { goTo(i); resetTimer(); });
  });

  goTo(0);
  startTimer();
})();


// ── CONTACT FORM VALIDATION ──
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  function showError(id, msg) {
    var el = document.getElementById(id);
    if (el) { el.textContent = msg; el.style.display = 'block'; }
  }

  function clearError(id) {
    var el = document.getElementById(id);
    if (el) { el.style.display = 'none'; }
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var valid = true;

    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var message = document.getElementById('message').value.trim();

    clearError('name-error');
    clearError('email-error');
    clearError('message-error');

    if (!name) {
      showError('name-error', 'Please enter your name.');
      valid = false;
    }

    if (!email) {
      showError('email-error', 'Please enter your email address.');
      valid = false;
    } else if (!validateEmail(email)) {
      showError('email-error', 'Please enter a valid email address.');
      valid = false;
    }

    if (!message) {
      showError('message-error', 'Please enter a message.');
      valid = false;
    }

    if (valid) {
      var success = document.getElementById('form-success');
      if (success) success.style.display = 'block';
      form.reset();
    }
  });
})();
