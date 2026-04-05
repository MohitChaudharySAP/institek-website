/* ===================================================
   INSTITEK — Landing Page JavaScript
   =================================================== */

/* ---------- NAVBAR SCROLL ---------- */
(function () {
  const navbar = document.getElementById('navbar');

  function handleScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run on load
})();

/* ---------- MOBILE HAMBURGER ---------- */
(function () {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', function () {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);

    // Animate hamburger spans
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close menu when a link is clicked
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    });
  });
})();

/* ---------- SCROLL FADE-UP OBSERVER ---------- */
(function () {
  const elements = document.querySelectorAll('.fade-up');

  if (!elements.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          // Stagger siblings a tiny bit
          const siblings = entry.target.parentElement
            ? Array.from(entry.target.parentElement.querySelectorAll('.fade-up'))
            : [];
          const index = siblings.indexOf(entry.target);
          const delay = Math.min(index * 80, 400);

          setTimeout(function () {
            entry.target.classList.add('visible');
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  elements.forEach(function (el) {
    observer.observe(el);
  });
})();

/* ---------- SMOOTH SCROLL ---------- */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      const navHeight = document.getElementById('navbar')?.offsetHeight || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();

/* ---------- LEAD FORM HANDLER ---------- */
(function () {
  const form = document.getElementById('lead-form');
  const modalOverlay = document.getElementById('modal-overlay');
  const closeModal = document.getElementById('close-modal');

  if (!form) return;

  function validatePhone(phone) {
    return /^[\+]?[\d\s\-]{8,}$/.test(phone.trim());
  }

  function setFieldError(input, msg) {
    input.style.borderColor = '#ef4444';
    let err = input.parentElement.querySelector('.field-error');
    if (!err) {
      err = document.createElement('span');
      err.className = 'field-error';
      err.style.cssText = 'font-size:12px;color:#f87171;margin-top:4px;display:block;';
      input.parentElement.appendChild(err);
    }
    err.textContent = msg;
  }

  function clearFieldErrors() {
    form.querySelectorAll('input, select, textarea').forEach(function (el) {
      el.style.borderColor = '';
    });
    form.querySelectorAll('.field-error').forEach(function (el) {
      el.remove();
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearFieldErrors();

    const institute = form.querySelector('#institute-name');
    const name = form.querySelector('#your-name');
    const phone = form.querySelector('#phone');
    const email = form.querySelector('#email');

    let valid = true;

    if (!institute.value.trim()) {
      setFieldError(institute, 'Please enter your institute name.');
      valid = false;
    }
    if (!name.value.trim()) {
      setFieldError(name, 'Please enter your name.');
      valid = false;
    }
    if (!phone.value.trim()) {
      setFieldError(phone, 'Phone number is required.');
      valid = false;
    } else if (!validatePhone(phone.value)) {
      setFieldError(phone, 'Please enter a valid phone number.');
      valid = false;
    }
    if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      setFieldError(email, 'Please enter a valid email address.');
      valid = false;
    }

    if (!valid) return;

    // Simulate submission
    const btnText = form.querySelector('.btn-text');
    const btnLoader = form.querySelector('.btn-loader');
    const submitBtn = form.querySelector('.form-submit');

    submitBtn.disabled = true;
    if (btnText) btnText.style.display = 'none';
    if (btnLoader) btnLoader.style.display = 'inline';

    setTimeout(function () {
      submitBtn.disabled = false;
      if (btnText) btnText.style.display = 'inline';
      if (btnLoader) btnLoader.style.display = 'none';

      form.reset();

      // Show success modal
      if (modalOverlay) {
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    }, 1200);
  });

  // Close modal
  if (closeModal) {
    closeModal.addEventListener('click', function () {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // ESC key closes modal
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
})();

/* ---------- COUNTER ANIMATION (Trust Numbers) ---------- */
(function () {
  const statNums = document.querySelectorAll('.stat-num');
  if (!statNums.length) return;

  function parseNum(str) {
    // Extract numeric portion
    const match = str.match(/([\d.]+)/);
    return match ? parseFloat(match[1]) : 0;
  }

  function formatNum(original, current) {
    return original.replace(/([\d.]+)/, function (_, n) {
      return Math.round(current);
    });
  }

  function animateCounter(el) {
    const original = el.textContent;
    const target = parseNum(original);
    if (!target) return;

    const duration = 1500;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;

      el.textContent = formatNum(original, current);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = original; // restore exact string
      }
    }

    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNums.forEach(function (el) {
    observer.observe(el);
  });
})();

/* ---------- WHATSAPP FLOAT: show after delay ---------- */
(function () {
  const waFloat = document.getElementById('wa-float');
  if (!waFloat) return;

  waFloat.style.opacity = '0';
  waFloat.style.transform = 'scale(0.7)';
  waFloat.style.transition = 'opacity 0.4s ease, transform 0.4s ease, box-shadow 0.25s';

  setTimeout(function () {
    waFloat.style.opacity = '1';
    waFloat.style.transform = 'scale(1)';
  }, 2500);
})();

/* ---------- ACTIVE NAV LINK HIGHLIGHT ---------- */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function updateActive() {
    const scrollY = window.scrollY + 100;
    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(function (link) {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + id) {
            link.style.color = 'var(--text-primary)';
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActive, { passive: true });
})();
