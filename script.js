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
        "Other languages available upon request"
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

document.addEventListener('DOMContentLoaded', function() {
    // Populate all dynamic content
    populateBusinessInfo();
    populateLanguages();
    populateServiceAreas();
    
    // Initialize interactive components
    initMobileMenu();
    initFAQ();
    initContactForm();
    
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Smooth scroll for anchor links
    initSmoothScroll();
});

// ============================================
// POPULATE BUSINESS INFORMATION
// ============================================

function populateBusinessInfo() {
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
        heroCallBtn.href = `tel:${CONFIG.PHONE_NUMBER.replace(/\D/g, '')}`;
        heroCallText.textContent = `Call ${CONFIG.PHONE_NUMBER}`;
    }
    
    // Contact section
    const contactPhone = document.getElementById('contact-phone');
    const contactPhoneLink = document.getElementById('contact-phone-link');
    if (contactPhone && contactPhoneLink) {
        contactPhone.textContent = CONFIG.PHONE_NUMBER;
        contactPhoneLink.href = `tel:${CONFIG.PHONE_NUMBER.replace(/\D/g, '')}`;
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
        footerPhoneLink.href = `tel:${CONFIG.PHONE_NUMBER.replace(/\D/g, '')}`;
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
    // Services section - languages list
    const languagesList = document.getElementById('languages-list');
    if (languagesList) {
        const languagesText = CONFIG.SUPPORTED_LANGUAGES.slice(0, -1).join(', ') + 
                             ' (' + CONFIG.SUPPORTED_LANGUAGES[CONFIG.SUPPORTED_LANGUAGES.length - 1] + ')';
        languagesList.textContent = languagesText;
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
// MOBILE MENU TOGGLE
// ============================================

function initMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInside = navToggle.contains(event.target) || navMenu.contains(event.target);
            if (!isClickInside && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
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
        
        question.addEventListener('click', function() {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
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
                
                // Reset form after 5 seconds
                setTimeout(() => {
                    form.reset();
                    form.style.display = 'flex';
                    formSuccess.style.display = 'none';
                }, 5000);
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
    const phoneRegex = /^[\d\s\-\(\)]+$/;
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
// SMOOTH SCROLL
// ============================================

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(event) {
            const href = this.getAttribute('href');
            
            // Only handle internal anchor links
            if (href !== '#' && href.startsWith('#')) {
                event.preventDefault();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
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
