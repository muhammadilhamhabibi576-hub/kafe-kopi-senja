/* ==========================================================================
   KOPI SENJA - INTERACTIVE SCRIPTS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. STICKY NAVBAR & BACK TO TOP BUTTON
       ========================================== */
    const navbar = document.getElementById('navbar');
    const backToTopBtn = document.getElementById('back-to-top-btn');
    const navLogo = document.getElementById('nav-logo');

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;

        // Sticky Navbar
        if (scrollPos > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back To Top Button
        if (scrollPos > 300) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });

    // Scroll back to top on click
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    /* ==========================================
       2. MOBILE MENU NAVIGATION
       ========================================== */
    const hamburger = document.getElementById('hamburger-menu');
    const navLinks = document.getElementById('nav-links');
    const navItems = navLinks.querySelectorAll('a');

    const toggleMobileMenu = () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        // Prevent body scrolling when mobile menu is open
        if (navLinks.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    hamburger.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking on any nav link
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });


    /* ==========================================
       3. MENU SECTOR TABS SWITCHING
       ========================================== */
    const tabDrinks = document.getElementById('tab-drinks');
    const tabFood = document.getElementById('tab-food');
    const drinksMenu = document.getElementById('drinks-menu');
    const foodMenu = document.getElementById('food-menu');

    const switchMenuTab = (activeTabBtn, activeMenuGrid, inactiveTabBtn, inactiveMenuGrid) => {
        // Toggle Active Button
        activeTabBtn.classList.add('active');
        inactiveTabBtn.classList.remove('active');

        // Switch Grid Visibility
        inactiveMenuGrid.classList.remove('active');
        setTimeout(() => {
            activeMenuGrid.classList.add('active');
        }, 200); // Small delay to let fade out finish
    };

    tabDrinks.addEventListener('click', () => {
        if (!tabDrinks.classList.contains('active')) {
            switchMenuTab(tabDrinks, drinksMenu, tabFood, foodMenu);
        }
    });

    tabFood.addEventListener('click', () => {
        if (!tabFood.classList.contains('active')) {
            switchMenuTab(tabFood, foodMenu, tabDrinks, drinksMenu);
        }
    });


    /* ==========================================
       4. GALLERY LIGHTBOX MODAL
       ========================================== */
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    
    let currentImageIndex = 0;
    const galleryImages = [];

    // Map all gallery images data
    galleryItems.forEach((item, index) => {
        const img = item.querySelector('.gallery-img');
        const title = item.querySelector('h4').textContent;
        galleryImages.push({
            src: img.src,
            caption: title
        });

        item.addEventListener('click', () => {
            currentImageIndex = index;
            openLightbox();
        });
    });

    const openLightbox = () => {
        updateLightboxContent();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    const updateLightboxContent = () => {
        const activeImg = galleryImages[currentImageIndex];
        lightboxImg.src = activeImg.src;
        lightboxCaption.textContent = activeImg.caption;
    };

    const nextLightboxImage = () => {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        updateLightboxContent();
    };

    const prevLightboxImage = () => {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        updateLightboxContent();
    };

    // Events
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', nextLightboxImage);
    lightboxPrev.addEventListener('click', prevLightboxImage);

    // Close on overlay click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextLightboxImage();
        if (e.key === 'ArrowLeft') prevLightboxImage();
    });


    /* ==========================================
       5. AUTOMATIC TESTIMONIALS SLIDER
       ========================================== */
    const testimonialSlider = document.getElementById('testimonials-slider');
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const testimonialPrev = document.getElementById('testimonial-prev');
    const testimonialNext = document.getElementById('testimonial-next');
    const sliderDotsContainer = document.getElementById('slider-dots');
    
    let activeSlideIndex = 0;
    let autoSlideInterval;
    const slideDuration = 5000; // 5 seconds

    const updateSlider = () => {
        // Translate slider width based on index
        testimonialSlider.style.transform = `translateX(-${activeSlideIndex * 100}%)`;
        
        // Sync Dots
        const dots = sliderDotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            if (index === activeSlideIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    };

    const nextSlide = () => {
        activeSlideIndex = (activeSlideIndex + 1) % testimonialSlides.length;
        updateSlider();
    };

    const prevSlide = () => {
        activeSlideIndex = (activeSlideIndex - 1 + testimonialSlides.length) % testimonialSlides.length;
        updateSlider();
    };

    const startAutoSlide = () => {
        stopAutoSlide();
        autoSlideInterval = setInterval(nextSlide, slideDuration);
    };

    const stopAutoSlide = () => {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
        }
    };

    // Control buttons
    testimonialNext.addEventListener('click', () => {
        nextSlide();
        startAutoSlide(); // Reset timer
    });

    testimonialPrev.addEventListener('click', () => {
        prevSlide();
        startAutoSlide(); // Reset timer
    });

    // Generate dynamic dots click listeners
    const dots = sliderDotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            activeSlideIndex = index;
            updateSlider();
            startAutoSlide(); // Reset timer
        });
    });

    // Pause on hover
    const testimonialsArea = document.getElementById('testimonials');
    testimonialsArea.addEventListener('mouseenter', stopAutoSlide);
    testimonialsArea.addEventListener('mouseleave', startAutoSlide);

    // Start auto slide on load
    startAutoSlide();


    /* ==========================================
       6. RESERVATION FORM VALIDATION
       ========================================== */
    const reservationForm = document.getElementById('reservation-form');
    const successAlert = document.getElementById('reservation-success-message');
    
    // Set date input minimum value to today
    const dateInput = document.getElementById('form-date');
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm = today.getMonth() + 1;
    let dd = today.getDate();
    
    if (mm < 10) mm = '0' + mm;
    if (dd < 10) dd = '0' + dd;
    
    dateInput.min = `${yyyy}-${mm}-${dd}`;

    // Helper functions
    const setError = (inputElement, state) => {
        const formGroup = inputElement.closest('.form-group');
        if (state) {
            formGroup.classList.add('invalid');
        } else {
            formGroup.classList.remove('invalid');
        }
    };

    const validatePhoneNumber = (number) => {
        // Validates Indonesian phone format (starts with +62, 62, or 08; length 9 to 15 digits)
        const phoneRegex = /^(?:\+62|62|0)8[1-9][0-9]{7,11}$/;
        return phoneRegex.test(number.replace(/\s+/g, ''));
    };

    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameEl = document.getElementById('form-name');
        const phoneEl = document.getElementById('form-phone');
        const dateEl = document.getElementById('form-date');
        const guestsEl = document.getElementById('form-guests');
        const messageEl = document.getElementById('form-message');

        let isFormValid = true;

        // 1. Name Validation
        if (nameEl.value.trim() === '') {
            setError(nameEl, true);
            isFormValid = false;
        } else {
            setError(nameEl, false);
        }

        // 2. Phone Validation
        if (!validatePhoneNumber(phoneEl.value)) {
            setError(phoneEl, true);
            isFormValid = false;
        } else {
            setError(phoneEl, false);
        }

        // 3. Date Validation
        const selectedDate = new Date(dateEl.value);
        const currentDateOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        
        if (dateEl.value === '' || selectedDate < currentDateOnly) {
            setError(dateEl, true);
            isFormValid = false;
        } else {
            setError(dateEl, false);
        }

        // 4. Guests Validation
        const guestCount = parseInt(guestsEl.value);
        if (isNaN(guestCount) || guestCount < 1 || guestCount > 20) {
            setError(guestsEl, true);
            isFormValid = false;
        } else {
            setError(guestsEl, false);
        }

        // 5. Message Length Validation (optional field)
        if (messageEl.value.length > 500) {
            setError(messageEl, true);
            isFormValid = false;
        } else {
            setError(messageEl, false);
        }

        // Handle Success Reservation Submission
        if (isFormValid) {
            // Display alert message block
            successAlert.style.display = 'block';
            successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Form data preparation for WhatsApp API
            const name = nameEl.value.trim();
            const phone = phoneEl.value.trim();
            const date = dateEl.value;
            const guests = guestsEl.value;
            const note = messageEl.value.trim() !== '' ? messageEl.value.trim() : '-';

            // Construct text message
            const waMessage = `Halo Kopi Senja! Saya ingin memesan meja reservasi dengan detail sebagai berikut:%0A%0A` + 
                              `• *Nama*: ${name}%0A` +
                              `• *WhatsApp*: ${phone}%0A` +
                              `• *Tanggal*: ${date}%0A` +
                              `• *Jumlah Tamu*: ${guests} orang%0A` +
                              `• *Pesan Tambahan*: ${note}%0A%0A` +
                              `Mohon konfirmasi ketersediaan mejanya. Terima kasih!`;

            // Open WhatsApp link (target UMKM phone number) after a 2-second timeout
            setTimeout(() => {
                successAlert.style.display = 'none';
                reservationForm.reset();
                window.open(`https://wa.me/6281234567890?text=${waMessage}`, '_blank');
            }, 2000);
        }
    });


    /* ==========================================
       7. SCROLL TRIGGER ANIMATIONS & STATISTICS
       ========================================== */
    const revealElements = document.querySelectorAll('.reveal');
    const statElements = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    // Stat counting animation function
    const animateStats = () => {
        statElements.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            let current = 0;
            const duration = 2000; // 2 seconds animation
            const increment = target / (duration / 16); // ~60fps rendering frame

            const updateCount = () => {
                current += increment;
                if (current < target) {
                    // For customers (5000+), add visual + notation
                    if (target >= 5000) {
                        stat.textContent = `${Math.floor(current).toLocaleString()}+`;
                    } else if (target === 50) {
                        stat.textContent = `${Math.floor(current)}+`;
                    } else {
                        stat.textContent = Math.floor(current);
                    }
                    requestAnimationFrame(updateCount);
                } else {
                    if (target >= 5000) {
                        stat.textContent = '5,000+';
                    } else if (target === 50) {
                        stat.textContent = '50+';
                    } else {
                        stat.textContent = `${target} Years`;
                    }
                }
            };

            updateCount();
        });
    };

    // IntersectionObserver options
    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger reveal animation active class
                entry.target.classList.add('active');

                // If about section stats are revealed, animate numbers once
                if (entry.target.contains(document.getElementById('stat-customers')) && !statsAnimated) {
                    statsAnimated = true;
                    animateStats();
                }

                // Stop observing elements once revealed (optimizes DOM rendering)
                if (!entry.target.classList.contains('stats-grid') && !entry.target.classList.contains('about-info')) {
                     observer.unobserve(entry.target);
                }
            }
        });
    }, observerOptions);

    // Register all elements to observer
    revealElements.forEach(element => {
        observer.observe(element);
    });

    // Make sure we also observe stats specifically in case about section isn't parent
    const statsGrid = document.querySelector('.stats-grid');
    if (statsGrid) {
        observer.observe(statsGrid);
    }
});

/* ==========================================
   8. QUICK FOOD/DRINK ORDER REDIRECTION
   ========================================== */
function quickOrder(itemName) {
    const defaultText = `Hi Kopi Senja! Saya ingin memesan menu *${itemName}* untuk orderan sekarang. Mohon info cara pembayarannya. Terima kasih!`;
    const encodedText = encodeURIComponent(defaultText);
    window.open(`https://wa.me/6281234567890?text=${encodedText}`, '_blank');
}
