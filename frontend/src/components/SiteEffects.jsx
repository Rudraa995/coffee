'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { createAppointment, sendContactMessage, createOrder } from '@/lib/api';

const VENDOR_SCRIPTS = [
  '/vendor/jquery.min.js',
  '/vendor/jquery-migrate-3.0.1.min.js',
  '/vendor/popper.min.js',
  '/vendor/bootstrap.min.js',
  '/vendor/jquery.easing.1.3.js',
  '/vendor/jquery.waypoints.min.js',
  '/vendor/jquery.stellar.min.js',
  '/vendor/owl.carousel.min.js',
  '/vendor/jquery.magnific-popup.min.js',
  '/vendor/aos.js',
  '/vendor/jquery.animateNumber.min.js',
  '/vendor/bootstrap-datepicker.js',
  '/vendor/jquery.timepicker.min.js',
  '/vendor/scrollax.min.js',
];

const GOOGLE_MAPS_URL =
  'https://maps.googleapis.com/maps/api/js?key=AIzaSyBVWaKrjvy3MaE7SQ74_uJiULgl1JY0H2s&sensor=false';

function loadScript(src) {
  return new Promise((resolve) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = false;
    script.onload = () => resolve();
    script.onerror = () => resolve();
    document.body.appendChild(script);
  });
}

function loadVendorScripts() {
  if (typeof window === 'undefined') return Promise.resolve();
  if (!window.__coffeeVendorPromise) {
    window.__coffeeVendorPromise = (async () => {
      for (const src of VENDOR_SCRIPTS) {
        await loadScript(src);
      }
    })();
  }
  return window.__coffeeVendorPromise;
}

function loadGoogleMaps() {
  if (window.google && window.google.maps) return Promise.resolve();
  if (!window.__coffeeMapsPromise) {
    window.__coffeeMapsPromise = loadScript(GOOGLE_MAPS_URL);
  }
  return window.__coffeeMapsPromise;
}

function initMap() {
  const mapElement = document.getElementById('map');
  if (!mapElement || mapElement.dataset.mapInitialized === 'true') return;
  if (!window.google || !window.google.maps) return;
  mapElement.dataset.mapInitialized = 'true';

  const myLatlng = new window.google.maps.LatLng(
    40.69847032728747,
    -73.9514422416687
  );

  const mapOptions = {
    zoom: 7,
    center: myLatlng,
    scrollwheel: false,
    styles: [
      { elementType: 'geometry', stylers: [{ color: '#242f3e' }] },
      { elementType: 'labels.text.stroke', stylers: [{ color: '#242f3e' }] },
      { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
      {
        featureType: 'administrative.locality',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#d59563' }],
      },
      {
        featureType: 'poi',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#d59563' }],
      },
      {
        featureType: 'poi.park',
        elementType: 'geometry',
        stylers: [{ color: '#263c3f' }],
      },
      {
        featureType: 'poi.park',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#6b9a76' }],
      },
      {
        featureType: 'road',
        elementType: 'geometry',
        stylers: [{ color: '#38414e' }],
      },
      {
        featureType: 'road',
        elementType: 'geometry.stroke',
        stylers: [{ color: '#212a37' }],
      },
      {
        featureType: 'road',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#9ca5b3' }],
      },
      {
        featureType: 'road.highway',
        elementType: 'geometry',
        stylers: [{ color: '#746855' }],
      },
      {
        featureType: 'road.highway',
        elementType: 'geometry.stroke',
        stylers: [{ color: '#1f2835' }],
      },
      {
        featureType: 'road.highway',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#f3d19c' }],
      },
      {
        featureType: 'transit',
        elementType: 'geometry',
        stylers: [{ color: '#2f3948' }],
      },
      {
        featureType: 'transit.station',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#d59563' }],
      },
      {
        featureType: 'water',
        elementType: 'geometry',
        stylers: [{ color: '#17263c' }],
      },
      {
        featureType: 'water',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#515c6d' }],
      },
      {
        featureType: 'water',
        elementType: 'labels.text.stroke',
        stylers: [{ color: '#17263c' }],
      },
    ],
  };

  const map = new window.google.maps.Map(mapElement, mapOptions);
  const addresses = ['New York'];

  for (let x = 0; x < addresses.length; x++) {
    window.jQuery.getJSON(
      'http://maps.googleapis.com/maps/api/geocode/json?address=' +
        addresses[x] +
        '&sensor=false',
      null,
      function (data) {
        if (!data || !data.results || !data.results[0]) return;
        const p = data.results[0].geometry.location;
        const latlng = new window.google.maps.LatLng(p.lat, p.lng);
        new window.google.maps.Marker({
          position: latlng,
          map: map,
          icon: '/images/loc.png',
        });
      }
    );
  }
}

function initGlobalBehaviours($) {
  if (window.__coffeeGlobalInit) return;
  window.__coffeeGlobalInit = true;

  $(window).stellar({
    responsive: true,
    parallaxBackgrounds: true,
    parallaxElements: true,
    horizontalScrolling: false,
    hideDistantElements: false,
    scrollProperty: 'scroll',
    horizontalOffset: 0,
    verticalOffset: 0,
  });

  if ($.Scrollax) {
    $.Scrollax();
  }

  const fullHeight = function () {
    $('.js-fullheight').css('height', $(window).height());
    $(window).resize(function () {
      $('.js-fullheight').css('height', $(window).height());
    });
  };
  fullHeight();

  setTimeout(function () {
    if ($('#ftco-loader').length > 0) {
      $('#ftco-loader').removeClass('show');
    }
  }, 1);

  $('nav .dropdown').hover(
    function () {
      const $this = $(this);
      $this.addClass('show');
      $this.find('> a').attr('aria-expanded', true);
      $this.find('.dropdown-menu').addClass('show');
    },
    function () {
      const $this = $(this);
      $this.removeClass('show');
      $this.find('> a').attr('aria-expanded', false);
      $this.find('.dropdown-menu').removeClass('show');
    }
  );

  $('#dropdown04').on('show.bs.dropdown', function () {
    console.log('show');
  });

  $(window).scroll(function () {
    const $w = $(this);
    const st = $w.scrollTop();
    const navbar = $('.ftco_navbar');
    const sd = $('.js-scroll-wrap');

    if (st > 150) {
      if (!navbar.hasClass('scrolled')) {
        navbar.addClass('scrolled');
      }
    }
    if (st < 150) {
      if (navbar.hasClass('scrolled')) {
        navbar.removeClass('scrolled sleep');
      }
    }
    if (st > 350) {
      if (!navbar.hasClass('awake')) {
        navbar.addClass('awake');
      }
      if (sd.length > 0) {
        sd.addClass('sleep');
      }
    }
    if (st < 350) {
      if (navbar.hasClass('awake')) {
        navbar.removeClass('awake');
        navbar.addClass('sleep');
      }
      if (sd.length > 0) {
        sd.removeClass('sleep');
      }
    }
  });

  $(document).on(
    'click',
    ".smoothscroll[href^='#'], #ftco-nav ul li a[href^='#']",
    function (e) {
      e.preventDefault();
      const hash = this.hash;
      const navToggler = $('.navbar-toggler');
      $('html, body').animate(
        {
          scrollTop: $(hash).offset().top,
        },
        700,
        'easeInOutExpo',
        function () {
          window.location.hash = hash;
        }
      );
      if (navToggler.is(':visible')) {
        navToggler.click();
      }
    }
  );

  // quantity buttons (previously inline scripts)
  $(document).on('click', '.quantity-right-plus', function (e) {
    e.preventDefault();
    const quantity = parseInt($('#quantity').val(), 10) || 0;
    $('#quantity').val(quantity + 1);
  });

  $(document).on('click', '.quantity-left-minus', function (e) {
    e.preventDefault();
    const quantity = parseInt($('#quantity').val(), 10) || 0;
    if (quantity > 0) {
      $('#quantity').val(quantity - 1);
    }
  });

  // forms -> FastAPI backend
  document.addEventListener('submit', async function (event) {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;

    if (form.classList.contains('appointment-form')) {
      event.preventDefault();
      const values = Array.from(
        form.querySelectorAll('input:not([type="submit"]), textarea')
      ).map((el) => el.value);
      try {
        await createAppointment({
          first_name: values[0] || '',
          last_name: values[1] || '',
          date: values[2] || '',
          time: values[3] || '',
          phone: values[4] || '',
          message: values[5] || '',
        });
      } catch (err) {
        console.error(err);
      }
    } else if (form.classList.contains('contact-form')) {
      event.preventDefault();
      const values = Array.from(
        form.querySelectorAll('input:not([type="submit"]), textarea')
      ).map((el) => el.value);
      try {
        await sendContactMessage({
          name: values[0] || '',
          email: values[1] || '',
          subject: values[2] || '',
          message: values[3] || '',
        });
      } catch (err) {
        console.error(err);
      }
    } else if (form.classList.contains('billing-form')) {
      event.preventDefault();
    }
  });

  // Place an order -> FastAPI backend
  $(document).on('click', 'a.btn', async function (e) {
    if ($(this).text().trim() !== 'Place an order') return;
    e.preventDefault();
    const form = document.querySelector('form.billing-form');
    if (!form) return;
    const inputs = form.querySelectorAll('input[type="text"]');
    const select = form.querySelector('select');
    try {
      await createOrder({
        first_name: inputs[0]?.value || '',
        last_name: inputs[1]?.value || '',
        country: select?.options[select.selectedIndex]?.text || '',
        address: inputs[2]?.value || '',
        apartment: inputs[3]?.value || '',
        city: inputs[4]?.value || '',
        postcode: inputs[5]?.value || '',
        phone: inputs[6]?.value || '',
        email: inputs[7]?.value || '',
      });
    } catch (err) {
      console.error(err);
    }
  });
}

function initPage($) {
  $('.home-slider').owlCarousel({
    loop: true,
    autoplay: true,
    margin: 0,
    animateOut: 'fadeOut',
    animateIn: 'fadeIn',
    nav: false,
    autoplayHoverPause: false,
    items: 1,
    navText: [
      "<span class='ion-md-arrow-back'></span>",
      "<span class='ion-chevron-right'></span>",
    ],
    responsive: {
      0: { items: 1, nav: false },
      600: { items: 1, nav: false },
      1000: { items: 1, nav: false },
    },
  });

  $('.carousel-work').owlCarousel({
    autoplay: true,
    center: true,
    loop: true,
    items: 1,
    margin: 30,
    stagePadding: 0,
    nav: true,
    navText: [
      '<span class="ion-ios-arrow-back">',
      '<span class="ion-ios-arrow-forward">',
    ],
    responsive: {
      0: { items: 1, stagePadding: 0 },
      600: { items: 2, stagePadding: 50 },
      1000: { items: 3, stagePadding: 100 },
    },
  });

  $('#section-counter').waypoint(
    function (direction) {
      if (
        direction === 'down' &&
        !$(this.element).hasClass('ftco-animated')
      ) {
        const comma_separator_number_step =
          $.animateNumber.numberStepFactories.separator(',');
        $('.number').each(function () {
          const $this = $(this);
          const num = $this.data('number');
          $this.animateNumber(
            {
              number: num,
              numberStep: comma_separator_number_step,
            },
            7000
          );
        });
      }
    },
    { offset: '95%' }
  );

  const i = { count: 0 };
  $('.ftco-animate').waypoint(
    function (direction) {
      if (
        direction === 'down' &&
        !$(this.element).hasClass('ftco-animated')
      ) {
        i.count++;
        $(this.element).addClass('item-animate');
        setTimeout(function () {
          $('body .ftco-animate.item-animate').each(function (k) {
            const el = $(this);
            setTimeout(function () {
              const effect = el.data('animate-effect');
              if (effect === 'fadeIn') {
                el.addClass('fadeIn ftco-animated');
              } else if (effect === 'fadeInLeft') {
                el.addClass('fadeInLeft ftco-animated');
              } else if (effect === 'fadeInRight') {
                el.addClass('fadeInRight ftco-animated');
              } else {
                el.addClass('fadeInUp ftco-animated');
              }
              el.removeClass('item-animate');
            }, k * 50, 'easeInOutExpo');
          });
        }, 100);
      }
    },
    { offset: '95%' }
  );

  if ($('.image-popup').length > 0) {
    $('.image-popup').magnificPopup({
      type: 'image',
      closeOnContentClick: true,
      closeBtnInside: true,
      fixedContentPos: true,
      mainClass: 'mfp-no-margins mfp-with-zoom',
      gallery: {
        enabled: true,
        navigateByImgClick: true,
        preload: [0, 1],
      },
      image: { verticalFit: true },
      zoom: { enabled: true, duration: 300 },
    });
  }

  if ($('.popup-youtube, .popup-vimeo, .popup-gmaps').length > 0) {
    $('.popup-youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
      disableOn: 700,
      type: 'iframe',
      mainClass: 'mfp-fade',
      removalDelay: 160,
      preloader: false,
      fixedContentPos: false,
    });
  }

  if ($('.appointment_date').length > 0) {
    $('.appointment_date').datepicker({
      format: 'm/d/yyyy',
      autoclose: true,
    });
  }

  if ($('.appointment_time').length > 0) {
    $('.appointment_time').timepicker();
  }

  if (document.getElementById('map')) {
    loadGoogleMaps().then(initMap);
  }
}

export default function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;

    loadVendorScripts().then(() => {
      if (cancelled) return;
      const $ = window.jQuery;
      if (!$) return;

      if (window.AOS) {
        window.AOS.init({ duration: 800, easing: 'slide' });
      }

      initGlobalBehaviours($);
      initPage($);
    });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}
