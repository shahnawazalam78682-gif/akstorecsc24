(() => {
  const slides = document.getElementById('slides');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('dots');

  if (!slides || !prevBtn || !nextBtn || !dotsContainer) return;

  let slideIndex = 0;
  const totalSlides = document.querySelectorAll('.slide').length;
  let timerId;

  for (let i = 0; i < totalSlides; i += 1) {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }

  const dots = document.querySelectorAll('.dot');

  function updateSlides() {
    slides.style.transform = `translateX(-${slideIndex * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === slideIndex));
  }

  function goToSlide(index) {
    slideIndex = index;
    updateSlides();
  }

  function nextSlide() {
    slideIndex = (slideIndex + 1) % totalSlides;
    updateSlides();
  }

  function prevSlide() {
    slideIndex = (slideIndex - 1 + totalSlides) % totalSlides;
    updateSlides();
  }

  function startAutoSlide() {
    if (timerId || totalSlides < 2) return;
    timerId = setInterval(nextSlide, 4000);
  }

  function stopAutoSlide() {
    if (!timerId) return;
    clearInterval(timerId);
    timerId = undefined;
  }

  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoSlide();
    } else {
      startAutoSlide();
    }
  });

  startAutoSlide();
})();
