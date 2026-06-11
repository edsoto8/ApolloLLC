// ============================================
// GLOBAL CONFIGURATION
// ============================================
//
// INSTRUCTIONS FOR CUSTOMIZATION:
//
// 1. UPDATE YOUR BUSINESS INFORMATION:
//    - Change LLC_NAME to your business name
//    - Update PHONE_NUMBER with your contact phone (format: "(XXX) XXX-XXXX")
//    - Update EMAIL_ADDRESS with your business email
//    - Update BUSINESS_ADDRESS with your physical address
//
// 2. CUSTOMIZE LANGUAGES:
//    - Add or remove languages from SUPPORTED_LANGUAGES array
//    - These will automatically appear in services and FAQ sections
//
// 3. CUSTOMIZE SERVICE AREAS:
//    - Add or remove cities from SERVICE_AREAS array
//    - These will automatically appear in the Service Area section
//
// 4. SAVE THIS FILE and refresh your browser
//
// All changes made here will automatically update throughout the entire website.
// ============================================

const CONFIG = {
    // Business Information
    LLC_NAME: "Your Legal Support Services LLC",
    PHONE_NUMBER: "(XXX) XXX-XXXX",
    EMAIL_ADDRESS: "info@yourbusiness.com",
    BUSINESS_ADDRESS: "West Chester, PA 19380",

    // Supported Languages
    SUPPORTED_LANGUAGES: [
        "English",
        "Spanish",
        "Portuguese",
        "French",
        "Mandarin Chinese",
        "Other languages upon request"
    ],

    // Service Areas (cities/regions)
    SERVICE_AREAS: [
        "Philadelphia",
        "Chester County",
        "Delaware County",
        "Montgomery County",
        "Lancaster",
        "Reading"
    ]
};

// ============================================
// INITIALIZATION
// ============================================

// Enables JS-dependent styling (e.g., scroll-reveal hidden states)
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function() {
    // Populate all dynamic content
    populateBusinessInfo();
    populateLanguages();
    populateServiceAreas();

    // Initialize interactive components
    initHeaderScroll();
    initMobileMenu();
    initFAQ();
    initContactForm();
    initScrollReveal();
    initBackToTop();

    // Set current year in footer
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
});

// ============================================
// POPULATE BUSINESS INFORMATION
// ============================================

function populateBusinessInfo() {
    const phoneHref = `tel:${CONFIG.PHONE_NUMBER.replace(/\D/g, '')}`;

    // Navigation brand
    const navBrand = document.getElementById('nav-brand');
    if (navBrand) navBrand.textContent = CONFIG.LLC_NAME;

    // Hero section
    const heroTitle = document.getElementById('hero-title');
    if (heroTitle) heroTitle.textContent = CONFIG.LLC_NAME;

    // Hero call button
    const heroCallBtn = document.getElementById('hero-call-btn');
    const heroCallText = document.getElementById('hero-call-text');
    if (heroCallBtn && heroCallText) {
        heroCallBtn.href = phoneHref;
        heroCallText.textContent = `Call ${CONFIG.PHONE_NUMBER}`;
    }

    // Contact section
    const contactPhone = document.getElementById('contact-phone');
    const contactPhoneLink = document.getElementById('contact-phone-link');
    if (contactPhone && contactPhoneLink) {
        contactPhone.textContent = CONFIG.PHONE_NUMBER;
        contactPhoneLink.href = phoneHref;
    }

    const contactEmail = document.getElementById('contact-email');
    const contactEmailLink = document.getElementById('contact-email-link');
    if (contactEmail && contactEmailLink) {
        contactEmail.textContent = CONFIG.EMAIL_ADDRESS;
        contactEmailLink.href = `mailto:${CONFIG.EMAIL_ADDRESS}`;
    }

    const contactAddress = document.getElementById('contact-address');
    if (contactAddress) contactAddress.textContent = CONFIG.BUSINESS_ADDRESS;

    // Footer
    const footerBusinessName = document.getElementById('footer-business-name');
    if (footerBusinessName) footerBusinessName.textContent = CONFIG.LLC_NAME;

    const footerAddress = document.getElementById('footer-address');
    if (footerAddress) footerAddress.textContent = CONFIG.BUSINESS_ADDRESS;

    const footerPhone = document.getElementById('footer-phone');
    const footerPhoneLink = document.getElementById('footer-phone-link');
    if (footerPhone && footerPhoneLink) {
        footerPhone.textContent = CONFIG.PHONE_NUMBER;
        footerPhoneLink.href = phoneHref;
    }

    const footerEmail = document.getElementById('footer-email');
    const footerEmailLink = document.getElementById('footer-email-link');
    if (footerEmail && footerEmailLink) {
        footerEmail.textContent = CONFIG.EMAIL_ADDRESS;
        footerEmailLink.href = `mailto:${CONFIG.EMAIL_ADDRESS}`;
    }

    const footerCopyrightName = document.getElementById('footer-copyright-name');
    if (footerCopyrightName) footerCopyrightName.textContent = CONFIG.LLC_NAME;
}

// ============================================
// POPULATE SUPPORTED LANGUAGES
// ============================================

function populateLanguages() {
    // Services section - language chips
    const languagesList = document.getElementById('languages-list');
    if (languagesList) {
        languagesList.innerHTML = '';
        CONFIG.SUPPORTED_LANGUAGES.forEach(lang => {
            const chip = document.createElement('span');
            chip.className = 'chip';
            chip.textContent = lang;
            languagesList.appendChild(chip);
        });
    }

    // FAQ section - languages answer
    const faqLanguages = document.getElementById('faq-languages');
    if (faqLanguages) {
        const languageList = CONFIG.SUPPORTED_LANGUAGES.map(lang => `<strong>${lang}</strong>`).join(', ');
        faqLanguages.innerHTML = `We currently provide services in: ${languageList}.
                                  If you need support in a language not listed, please contact us
                                  and we'll do our best to accommodate your needs.`;
    }
}

// ============================================
// POPULATE SERVICE AREAS
// ============================================

function populateServiceAreas() {
    const serviceAreasList = document.getElementById('service-areas-list');
    if (serviceAreasList) {
        serviceAreasList.innerHTML = '';
        CONFIG.SERVICE_AREAS.forEach(area => {
            const li = document.createElement('li');
            li.textContent = area;
            serviceAreasList.appendChild(li);
        });
    }
}

// ============================================
// HEADER SCROLL STATE
// ============================================

function initHeaderScroll() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const update = () => header.classList.toggle('scrolled', window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
}

// ============================================
// MOBILE MENU TOGGLE
// ============================================

function initMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        const setOpen = (open) => {
            navMenu.classList.toggle('active', open);
            navToggle.setAttribute('aria-expanded', String(open));
        };

        navToggle.addEventListener('click', function() {
            setOpen(!navMenu.classList.contains('active'));
        });

        // Close menu when clicking on a link
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => setOpen(false));
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInside = navToggle.contains(event.target) || navMenu.contains(event.target);
            if (!isClickInside && navMenu.classList.contains('active')) {
                setOpen(false);
            }
        });

        // Close menu on Escape
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && navMenu.classList.contains('active')) {
                setOpen(false);
                navToggle.focus();
            }
        });
    }
}

// ============================================
// FAQ ACCORDION
// ============================================

function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;

        question.addEventListener('click', function() {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    const otherQuestion = otherItem.querySelector('.faq-question');
                    if (otherQuestion) otherQuestion.setAttribute('aria-expanded', 'false');
                }
            });

            // Toggle current item
            const isOpen = item.classList.toggle('active');
            question.setAttribute('aria-expanded', String(isOpen));
        });
    });
}

// ============================================
// CONTACT FORM VALIDATION & SUBMISSION
// ============================================

function initContactForm() {
    const form = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');

    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();

            // Clear previous errors
            clearFormErrors();

            // Validate form
            const isValid = validateForm();

            if (isValid) {
                // Get form data
                const formData = {
                    name: document.getElementById('name').value.trim(),
                    phone: document.getElementById('phone').value.trim(),
                    email: document.getElementById('email').value.trim(),
                    service: document.getElementById('service').value,
                    datetime: document.getElementById('datetime').value.trim(),
                    message: document.getElementById('message').value.trim()
                };

                // Create mailto link with form data
                const subject = encodeURIComponent(`Service Request from ${formData.name}`);
                const body = encodeURIComponent(
                    `Name: ${formData.name}\n` +
                    `Phone: ${formData.phone}\n` +
                    `Email: ${formData.email}\n` +
                    `Service Needed: ${formData.service}\n` +
                    `Preferred Date/Time: ${formData.datetime || 'Not specified'}\n\n` +
                    `Message:\n${formData.message}`
                );

                const mailtoLink = `mailto:${CONFIG.EMAIL_ADDRESS}?subject=${subject}&body=${body}`;

                // Hide form and show success message
                form.style.display = 'none';
                formSuccess.style.display = 'block';

                // Open mailto link (optional - some browsers may block this)
                setTimeout(() => {
                    window.location.href = mailtoLink;
                }, 500);

                // Reset form after 8 seconds
                setTimeout(() => {
                    form.reset();
                    form.style.display = 'flex';
                    formSuccess.style.display = 'none';
                }, 8000);
            }
        });
    }
}

function validateForm() {
    let isValid = true;

    // Validate name
    const name = document.getElementById('name');
    if (name.value.trim() === '') {
        showError('name', 'Please enter your full name');
        isValid = false;
    }

    // Validate phone
    const phone = document.getElementById('phone');
    const phoneRegex = /^[\d\s\-\(\)\+\.]+$/;
    if (phone.value.trim() === '') {
        showError('phone', 'Please enter your phone number');
        isValid = false;
    } else if (!phoneRegex.test(phone.value.trim())) {
        showError('phone', 'Please enter a valid phone number');
        isValid = false;
    }

    // Validate email
    const email = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === '') {
        showError('email', 'Please enter your email address');
        isValid = false;
    } else if (!emailRegex.test(email.value.trim())) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }

    // Validate service
    const service = document.getElementById('service');
    if (service.value === '') {
        showError('service', 'Please select a service');
        isValid = false;
    }

    // Validate message
    const message = document.getElementById('message');
    if (message.value.trim() === '') {
        showError('message', 'Please enter a message');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showError('message', 'Please enter a more detailed message (at least 10 characters)');
        isValid = false;
    }

    return isValid;
}

function showError(fieldId, message) {
    const errorElement = document.getElementById(`${fieldId}-error`);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('visible');
    }

    const field = document.getElementById(fieldId);
    if (field) {
        field.style.borderColor = 'var(--color-error)';
    }
}

function clearFormErrors() {
    const errorElements = document.querySelectorAll('.form-error');
    errorElements.forEach(error => {
        error.textContent = '';
        error.classList.remove('visible');
    });

    const formFields = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
    formFields.forEach(field => {
        field.style.borderColor = '';
    });
}

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================

function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
        // No observer support — show everything immediately
        revealElements.forEach(el => el.classList.add('revealed'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => observer.observe(el));
}

// ============================================
// BACK TO TOP BUTTON
// ============================================

function initBackToTop() {
    const backToTop = document.getElementById('back-to-top');
    if (!backToTop) return;

    const update = () => backToTop.classList.toggle('visible', window.scrollY > 600);
    update();
    window.addEventListener('scroll', update, { passive: true });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Simple function to update config at runtime (for testing)
function updateConfig(newConfig) {
    Object.assign(CONFIG, newConfig);
    populateBusinessInfo();
    populateLanguages();
    populateServiceAreas();
    console.log('Configuration updated successfully!');
}

// Export for potential use in browser console
if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
    window.updateConfig = updateConfig;
}
