(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();


    // Initiate the wowjs
    new WOW().init();


    // Fixed Navbar
    $('.fixed-top').css('top', $('.top-bar').height());
    $(window).scroll(function () {
        if ($(this).scrollTop()) {
            $('.fixed-top').addClass('bg-dark').css('top', 0);
        } else {
            $('.fixed-top').removeClass('bg-dark').css('top', $('.top-bar').height());
        }
    });


    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });

    $('.back-to-top').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 1500, 'easeInOutExpo');
        return false;
    });


    // Header carousel
    $(".header-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        loop: true,
        nav: true,
        dots: true,
        items: 1,
        navText: [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ]
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    

    
    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 25,
        loop: true,
        center: true,
        dots: false,
        nav: true,
        navText: [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ],
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 2
            },
            992: {
                items: 3
            }
        }
    });

    // Amenities carousel
    $(".amenities-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 25,
        loop: true,
        center: true,
        dots: false,
        nav: true,
        navText: [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ],
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 2
            },
            992: {
                items: 3
            }
        }
    });

    /**
   * Initiate glightbox (with error handling)
   */
    try {
        if (typeof GLightbox !== 'undefined') {
            const glightbox = GLightbox({
                selector: '.glightbox'
            });
        }
    } catch (e) {
        console.log('GLightbox not loaded, skipping...');
    }


    /**
   * Init swiper sliders (with error handling)
   */
    try {
        if (typeof Swiper !== 'undefined') {
            function initSwiper() {
                document.querySelectorAll(".init-swiper").forEach(function (swiperElement) {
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
        }
    } catch (e) {
        console.log('Swiper not loaded, skipping...');
    }

    /**
   * Init isotope layout and filters (with error handling)
   */
    try {
        if (typeof Isotope !== 'undefined' && typeof imagesLoaded !== 'undefined') {
            document.querySelectorAll('.isotope-layout').forEach(function (isotopeItem) {
                let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
                let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
                let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

                let initIsotope;
                imagesLoaded(isotopeItem.querySelector('.isotope-container'), function () {
                    initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
                        itemSelector: '.isotope-item',
                        layoutMode: layout,
                        filter: filter,
                        sortBy: sort
                    });
                });

                isotopeItem.querySelectorAll('.isotope-filters li').forEach(function (filters) {
                    filters.addEventListener('click', function () {
                        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
                        this.classList.add('filter-active');
                        initIsotope.arrange({
                            filter: this.getAttribute('data-filter')
                        });
                        if (typeof aosInit === 'function') {
                            aosInit();
                        }
                    }, false);
                });
            });
        }
    } catch (e) {
        console.log('Isotope not loaded, skipping...');
    }


})(jQuery);

