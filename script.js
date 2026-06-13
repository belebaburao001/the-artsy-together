document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Navigation Header Scroll Effect ---
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- 2. Mobile Menu Toggle ---
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link, .nav-btn');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // --- 3. Scroll Reveal Animations (Intersection Observer) ---
  const revealElements = document.querySelectorAll('.reveal-up');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once revealed, no need to keep observing this element
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null, // viewport
    threshold: 0.1, // trigger when 10% of element is visible
    rootMargin: '0px 0px -50px 0px' // adjust bottom margin to trigger slightly early
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- 4. Interactive Workshop Registration Hook ---
  const registerTriggers = document.querySelectorAll('.register-trigger-btn');
  const workshopSelect = document.getElementById('workshop');
  const registerSection = document.getElementById('register');

  registerTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedValue = btn.getAttribute('data-workshop');
      
      if (selectedValue && workshopSelect) {
        // Pre-select the workshop in the dropdown
        workshopSelect.value = selectedValue;
      }

      // Smooth scroll to the registration card
      registerSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  // --- 5. Registration Form Submit & Success Screen State ---
  const registerForm = document.getElementById('register-form');
  const formContainer = document.getElementById('form-container');
  const successOverlay = document.getElementById('success-overlay');
  
  const summaryName = document.getElementById('summary-name');
  const summaryWorkshop = document.getElementById('summary-workshop');
  const successDoneBtn = document.getElementById('success-done-btn');

  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault(); // Intercept actual form post

      const submitBtn = registerForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.textContent : 'Secure My Spot';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
      }

      const formData = new FormData(registerForm);

      fetch(registerForm.action, {
        method: registerForm.method,
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })
      .then(response => {
        if (response.ok) {
          const nameVal = document.getElementById('name').value;
          const workshopVal = document.getElementById('workshop').value;

          // Extract only the workshop title, removing price tags for cleaner confirmation summary
          const cleanWorkshopVal = workshopVal ? workshopVal.split(' ($')[0] : '';

          // Update confirmation screen fields
          if (summaryName) summaryName.textContent = nameVal;
          if (summaryWorkshop) summaryWorkshop.textContent = cleanWorkshopVal;

          // Smoothly hide form and show success
          formContainer.style.display = 'none';
          successOverlay.style.display = 'flex';

          // Scroll to center the success card
          registerSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          response.json().then(data => {
            if (Object.hasOwn(data, 'errors')) {
              alert(data.errors.map(error => error.message).join(", "));
            } else {
              alert("Oops! There was a problem submitting your form. Please try again.");
            }
          });
        }
      })
      .catch(error => {
        alert("Oops! There was a network problem submitting your form. Please try again.");
      })
      .finally(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      });
    });
  }

  // Back to Home/Reset Action on Success screen
  if (successDoneBtn) {
    successDoneBtn.addEventListener('click', () => {
      // Reset form fields
      if (registerForm) registerForm.reset();

      // Smoothly swap screens back
      successOverlay.style.display = 'none';
      formContainer.style.display = 'block';

      // Scroll smoothly back to top of the page
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- 6. Smooth Scroll for Logo Click ---
  const navLogo = document.getElementById('nav-logo');
  if (navLogo) {
    navLogo.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
