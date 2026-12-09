/**
* Template Name: iPortfolio
* Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
* Updated: Jun 29 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Respect the "reduce motion" system setting
   */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Header toggle
   * On small screens the sidebar is off-canvas: while it is closed it is made
   * inert, so keyboard and screen-reader users don't land on invisible links.
   */
  const header = document.querySelector('#header');
  const headerToggleBtn = document.querySelector('.header-toggle');
  const desktopQuery = window.matchMedia('(min-width: 1200px)');

  function syncHeaderState() {
    const open = header.classList.contains('header-show');
    header.inert = !desktopQuery.matches && !open;
    headerToggleBtn.setAttribute('aria-expanded', String(open));
    headerToggleBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }

  function headerToggle() {
    header.classList.toggle('header-show');
    headerToggleBtn.classList.toggle('bi-list');
    headerToggleBtn.classList.toggle('bi-x');
    syncHeaderState();
  }
  headerToggleBtn.addEventListener('click', headerToggle);
  desktopQuery.addEventListener('change', syncHeaderState);
  syncHeaderState();

  // Escape closes the mobile menu and returns focus to the toggle
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('header-show')) {
      headerToggle();
      headerToggleBtn.focus();
    }
  });

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false,
      disable: reduceMotion
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js (static text when reduced motion is requested)
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    if (reduceMotion) {
      selectTyped.textContent = typed_strings[0].trim();
    } else new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox',
    touchNavigation: true,
    keyboardNavigation: true,
    closeButton: true,
    loop: true,
    zoomable: true
  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Init Photo Gallery Swiper
   */
  function initPhotoGallery() {
    const photoGallerySlider = document.querySelector('.photogallery-slider');
    if (photoGallerySlider) {
      const gallerySwiper = new Swiper(photoGallerySlider, {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        breakpoints: {
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 30,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
        },
      });

      // Pause/play control for the slideshow (WCAG 2.2.2); paused from the start with reduced motion
      const galleryToggle = document.querySelector('.gallery-toggle');
      let userPaused = false;

      function setGalleryPaused(paused) {
        userPaused = paused;
        if (paused) {
          gallerySwiper.autoplay.stop();
        } else {
          gallerySwiper.autoplay.start();
        }
        if (galleryToggle) {
          galleryToggle.setAttribute('aria-pressed', String(paused));
          galleryToggle.textContent = paused ? 'Play slideshow' : 'Pause slideshow';
        }
      }

      // Swiper resumes autoplay on pointer leave / tab focus: keep it stopped if the user paused it
      const keepPaused = () => { if (userPaused) gallerySwiper.autoplay.stop(); };
      gallerySwiper.on('autoplayResume', keepPaused);
      gallerySwiper.on('autoplayStart', keepPaused);
      photoGallerySlider.addEventListener('pointerleave', keepPaused);

      if (galleryToggle) {
        galleryToggle.addEventListener('click', () => setGalleryPaused(!userPaused));
      }
      if (reduceMotion) setGalleryPaused(true);
    }
  }

  window.addEventListener("load", initPhotoGallery);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: reduceMotion ? 'auto' : 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();
  /**
   * Fix AOS recalculation on Accordion toggle
   */
  window.addEventListener('load', () => {
    const accordions = document.querySelectorAll('.accordion');
    accordions.forEach(accordion => {
      accordion.addEventListener('shown.bs.collapse', () => {
        if (typeof AOS !== 'undefined') AOS.refresh();
      });
      accordion.addEventListener('hidden.bs.collapse', () => {
        if (typeof AOS !== 'undefined') AOS.refresh();
      });
    });
  });
