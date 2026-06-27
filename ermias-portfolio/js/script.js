/* 
  =========================================
  ERMIAS LEMMA PORTFOLIO BEHAVIOR SCRIPT
  =========================================
  Author: Ermias Lemma
  Version: 1.0.0
*/

document.addEventListener('DOMContentLoaded', () => {

  // =========================================
  // 1. Loading Screen Fadeout
  // =========================================
  const loader = document.getElementById('loader');
  
  // Safeguard: Hide loader even if load event takes too long
  const forceHideLoader = setTimeout(() => {
    if (loader) {
      loader.style.opacity = '0';
      loader.style.visibility = 'hidden';
    }
  }, 3000);

  window.addEventListener('load', () => {
    clearTimeout(forceHideLoader);
    if (loader) {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.visibility = 'hidden';
      }, 500);
    }
  });


  // =========================================
  // 2. Header Scroll Effect
  // =========================================
  const header = document.getElementById('header');
  
  const handleHeaderScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleHeaderScroll);
  // Run once initially to set correct state on reload
  handleHeaderScroll();


  // =========================================
  // 3. Mobile Navigation Burger Menu
  // =========================================
  const burgerMenu = document.getElementById('burger-menu');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMenu = () => {
    const isOpen = navMenu.classList.toggle('open');
    burgerMenu.classList.toggle('open');
    burgerMenu.setAttribute('aria-expanded', isOpen);
  };

  const closeMenu = () => {
    navMenu.classList.remove('open');
    burgerMenu.classList.remove('open');
    burgerMenu.setAttribute('aria-expanded', 'false');
  };

  burgerMenu.addEventListener('click', toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu if user clicks outside of the nav area
  document.addEventListener('click', (e) => {
    if (!burgerMenu.contains(e.target) && !navMenu.contains(e.target)) {
      closeMenu();
    }
  });


  // =========================================
  // 4. Animated Typing Effect
  // =========================================
  const typingElement = document.getElementById('typing-text');
  const roles = [
    'Web Developer',
    'Mobile App Developer',
    'UI/UX Designer',
    'Computer Science Student'
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  const typeEffect = () => {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      // Deleting text
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Faster deleting speed
    } else {
      // Typing text
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100; // Standard typing speed
    }

    // Checking word completion states
    if (!isDeleting && charIndex === currentRole.length) {
      // Pause at full word
      typingSpeed = 2000; 
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      // Go to next word
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Small delay before typing next word
    }

    setTimeout(typeEffect, typingSpeed);
  };

  if (typingElement) {
    typeEffect();
  }


  // =========================================
  // 5. Scroll Reveal Animations (IntersectionObserver)
  // =========================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve after animating once to lock state
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  // =========================================
  // 6. Active Navigation Highlighting
  // =========================================
  const sections = document.querySelectorAll('section');
  
  const navObserverOptions = {
    threshold: 0.3,
    rootMargin: '-20% 0px -40% 0px'
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach(section => navObserver.observe(section));


  // =========================================
  // 7. Skills Progress Bars (Scroll Triggered)
  // =========================================
  const progressBars = document.querySelectorAll('.skill-progress');

  const progressObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const targetPercent = entry.target.getAttribute('data-percent');
        entry.target.style.width = `${targetPercent}%`;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  progressBars.forEach(bar => progressObserver.observe(bar));


  // =========================================
  // 8. Project Filtering System
  // =========================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active filter button class
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('fade-out');
          card.classList.add('fade-in');
        } else {
          card.classList.remove('fade-in');
          card.classList.add('fade-out');
        }
      });
    });
  });


  // =========================================
  // 9. Statistics Counter Animation
  // =========================================
  const statNumbers = document.querySelectorAll('.stat-number');

  const animateCounter = (element) => {
    const target = parseInt(element.getAttribute('data-target'), 10);
    const duration = 2000; // 2 seconds animation duration
    const stepTime = Math.max(Math.floor(duration / target), 30);
    let current = 0;

    const counterInterval = setInterval(() => {
      current++;
      element.textContent = current + '+';
      if (current >= target) {
        element.textContent = target + '+';
        clearInterval(counterInterval);
      }
    }, stepTime);
  };

  const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(num => statsObserver.observe(num));


  // =========================================
  // 10. Contact Form Validation
  // =========================================
  const contactForm = document.getElementById('portfolio-contact-form');
  const successAlert = document.getElementById('form-success-alert');
  const errorAlert = document.getElementById('form-error-alert');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Clear alerts initially
      successAlert.style.display = 'none';
      errorAlert.style.display = 'none';

      // Inputs
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      // Email regex validator
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Validation check
      if (!name || !email || !emailRegex.test(email) || !subject || !message) {
        errorAlert.style.display = 'block';
        // Auto scroll to alert
        errorAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }

      // If valid, simulate submission
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnHTML = submitBtn.innerHTML;
      
      // Button states during submitting
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>';

      setTimeout(() => {
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
        
        // Show success alert and clear inputs
        successAlert.style.display = 'block';
        contactForm.reset();
        
        // Auto scroll to alert
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Hide alert after 5 seconds
        setTimeout(() => {
          successAlert.style.display = 'none';
        }, 5000);
      }, 1500);
    });
  }


  // =========================================
  // 11. Back to Top Button
  // =========================================
  const backToTopBtn = document.getElementById('back-to-top');

  const handleBackToTopVisibility = () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  };

  window.addEventListener('scroll', handleBackToTopVisibility);

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});
