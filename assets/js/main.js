document.addEventListener("DOMContentLoaded", () => {
  const burgerMenu = document.getElementById("burgerMenu");
  const navLinks = document.getElementById("navLinks");
  let scrollY = 0;

  burgerMenu.addEventListener("click", () => {
    const isOpen = navLinks.classList.contains("active");

    if (isOpen) {
      burgerMenu.classList.remove("active");
      navLinks.classList.remove("active");
      document.body.classList.remove("menu-open");
      window.scrollTo(0, scrollY);
    } else {
      scrollY = window.scrollY;
      burgerMenu.classList.add("active");
      navLinks.classList.add("active");
      document.body.classList.add("menu-open");
    }
  });

  document.addEventListener("click", (e) => {
    if (!burgerMenu.contains(e.target) && !navLinks.contains(e.target)) {
      const isMenuOpen = navLinks.classList.contains("active");
      if (isMenuOpen) {
        burgerMenu.classList.remove("active");
        navLinks.classList.remove("active");
        document.body.classList.remove("menu-open");
        window.scrollTo(0, scrollY);
      }
    }
  });

  // Анимация появления при загрузке
  const mainSection = document.querySelector('.main-section');
  const placeOrderSection = document.querySelector('.place_order-section');
  
  if (mainSection) {
    mainSection.style.opacity = '1';
    mainSection.style.animation = 'fadeInUp 0.8s ease forwards';
  }
  
  if (placeOrderSection) {
    placeOrderSection.style.opacity = '1';
    placeOrderSection.style.animation = 'fadeInUp 0.8s ease forwards 0.3s';
  }

  // Range slider progress
  const percentRange = document.getElementById('percent_range');
  if (percentRange) {
    const updateProgress = () => {
      const value = percentRange.value;
      const progress = (value / percentRange.max) * 100;
      percentRange.style.setProperty('--progress', `${progress}%`);
    };
    
    percentRange.addEventListener('input', updateProgress);
    updateProgress();
  }

  // Parallax эффект для фона
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const mainSectionBg = document.querySelector('.bg-main');
    if (mainSectionBg) {
      mainSectionBg.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
  });
});
