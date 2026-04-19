/**
 * Main Application Logic
 * Handles WhatsApp integration, scroll events, and dynamic UI touches.
 */

// Replace with the shop's actual WhatsApp number (including country code, e.g., 1 for US, 91 for India)
const WHATSAPP_NUMBER = "6374987800";

/**
 * Open WhatsApp with a pre-filled, URI-encoded message.
 * @param {string} message - The initial text message to populate in the chat.
 */
function openWhatsApp(message) {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
}

document.addEventListener('DOMContentLoaded', () => {

    // Header Scroll Effect
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Adjust for fixed header
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });

                // Update active class on nav links
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });

    // Enhance UI intersections (simple fade-in animation system)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const animateOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation to elements
    const elementsToAnimate = [
        ...document.querySelectorAll('.section-header'),
        ...document.querySelectorAll('.product-card'),
        document.querySelector('.about-text'),
        document.querySelector('.about-image-wrapper')
    ];

    elementsToAnimate.forEach(el => {
        if (el) {
            el.style.opacity = "0";
            el.style.transform = "translateY(30px)";
            el.style.transition = "all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
            animateOnScroll.observe(el);
        }
    });

    // Mobile Menu Toggle (Basic implementation)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            // Simplified mobile menu handling for this static structure
            const isFlex = window.getComputedStyle(navLinks).display !== 'none';
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
                navLinks.style.flexDirection = '';
                navLinks.style.position = '';
                navLinks.style.background = '';
                navLinks.style.width = '';
                navLinks.style.padding = '';
                navLinks.style.top = '';
                navLinks.style.left = '';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.background = 'var(--bg-secondary)';
                navLinks.style.width = '100%';
                navLinks.style.padding = '2rem';
                navLinks.style.top = 'var(--nav-height)';
                navLinks.style.left = '0';
                navLinks.style.boxShadow = 'var(--shadow-soft)';
            }
        });
    }
});
