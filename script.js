// Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Mobile menu toggle
        const mobileMenu = document.querySelector('.mobile-menu');
        const navLinks = document.querySelector('.nav-links');

        mobileMenu.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'white';
            navLinks.style.flexDirection = 'column';
            navLinks.style.padding = '1rem';
            navLinks.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        });

        // Add scroll effect to nav
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav');
            if (window.scrollY > 100) {
                nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
            } else {
                nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            }
        });

const form = document.getElementById('consultationForm');
        const submitBtn = document.getElementById('submitBtn');
        const whatsappBtn = document.getElementById('whatsappBtn');
        const errorMessage = document.getElementById('errorMessage');
        const successMessage = document.getElementById('successMessage');
        const redirectUrl = document.getElementById('redirectUrl');

        // Helper: Get form data as object
        function getFormData() {
            return {
                learnerName: document.getElementById('learnerName').value.trim(),
                service: document.getElementById('service').value,
                classLevel: document.getElementById('classLevel').value,
                age: document.getElementById('age').value,
                parentName: document.getElementById('parentName').value.trim(),
                contact: document.getElementById('contact').value.trim(),
                country: document.getElementById('country').value.trim()
            };
        }

        // Helper: Build WhatsApp message
        function buildWhatsAppMessage(data) {
            return `*New Consultation Request - Tutorium Learning*%0A%0A` +
                   `*👨‍🎓 LEARNER INFORMATION*%0A` +
                   `• Full Name: ${data.learnerName}%0A` +
                   `• Service: ${data.service}%0A` +
                   `• Class: ${data.classLevel}%0A` +
                   `• Age: ${data.age}%0A%0A` +
                   `*👨‍👩‍👧 PARENT/GUARDIAN INFORMATION*%0A` +
                   `• Full Name: ${data.parentName}%0A` +
                   `• WhatsApp/Email: ${data.contact}%0A` +
                   `• Country: ${data.country}%0A%0A` +
                   `Please confirm availability for a free consultation. Thank you!`;
        }

        // Validate form
        function validateForm(data) {
            if (!data.learnerName || !data.service || !data.classLevel || !data.age || 
                !data.parentName || !data.contact || !data.country) {
                return 'Please fill in all required fields.';
            }
            if (data.age < 4 || data.age > 18) {
                return 'Age must be between 4 and 18 years.';
            }
            return null;
        }

        // Show error
        function showError(message) {
            errorMessage.textContent = message;
            errorMessage.classList.add('show');
            setTimeout(() => errorMessage.classList.remove('show'), 5000);
        }

        // WhatsApp button handler - sends directly to WhatsApp
        whatsappBtn.addEventListener('click', function() {
            const data = getFormData();
            const validationError = validateForm(data);
            
            if (validationError) {
                showError(validationError);
                return;
            }

            const whatsappMessage = buildWhatsAppMessage(data);
            const whatsappUrl = `https://wa.me/2347080357847?text=${whatsappMessage}`;
            
            // Open WhatsApp in new tab
            window.open(whatsappUrl, '_blank');
            
            // Show success message
            successMessage.classList.add('show');
            setTimeout(() => {
                successMessage.classList.remove('show');
            }, 5000);
        });

        // Form submission - sends to email via FormSubmit
        form.addEventListener('submit', function(e) {
            const data = getFormData();
            const validationError = validateForm(data);
            
            if (validationError) {
                e.preventDefault();
                showError(validationError);
                return;
            }

            // Set redirect URL to current page after submission
            redirectUrl.value = window.location.href + '?submitted=true';

            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner"></span> Submitting...';

            // Build WhatsApp message to open after email submission
            const whatsappMessage = buildWhatsAppMessage(data);
            const whatsappUrl = `https://wa.me/2347080357847?text=${whatsappMessage}`;
            
            // Store WhatsApp URL to open after redirect
            sessionStorage.setItem('pendingWhatsApp', whatsappUrl);
        });

        // Check if form was just submitted (after FormSubmit redirect)
        window.addEventListener('load', function() {
            const urlParams = new URLSearchParams(window.location.search);
            
            if (urlParams.get('submitted') === 'true') {
                successMessage.classList.add('show');
                
                // Open WhatsApp after successful email submission
                const pendingWhatsApp = sessionStorage.getItem('pendingWhatsApp');
                if (pendingWhatsApp) {
                    setTimeout(() => {
                        window.open(pendingWhatsApp, '_blank');
                        sessionStorage.removeItem('pendingWhatsApp');
                    }, 1500);
                }
                
                // Clean URL
                window.history.replaceState({}, document.title, window.location.pathname);
                
                // Reset form
                form.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Consultation Request';
                
                setTimeout(() => successMessage.classList.remove('show'), 6000);
            }
        });

        // Auto-format age input
        document.getElementById('age').addEventListener('input', function(e) {
            if (this.value > 18) this.value = 18;
            if (this.value < 0) this.value = '';
        });


/**
 * Tutorium Learning - Performance Optimization Script
 * Implements lazy loading, deferred animations, and resource optimization
 */

(function() {
    'use strict';

    // ============================================
    // 1. LAZY LOAD IMAGES
    // ============================================
    function initLazyLoading() {
        // Convert all images to lazy loading
        const images = document.querySelectorAll('img');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        
                        // Load the actual image
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.classList.add('loaded');
                        }
                        
                        // Remove observer once loaded
                        observer.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px 0px', // Start loading 50px before image is visible
                threshold: 0.01
            });

            images.forEach(img => {
                // Store original src in data attribute
                if (img.src && !img.dataset.src) {
                    img.dataset.src = img.src;
                    img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"%3E%3C/svg%3E';
                }
                imageObserver.observe(img);
            });
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                }
            });
        }
    }

    // ============================================
    // 2. DEFER ANIMATIONS UNTIL VISIBLE
    // ============================================
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll(
            '.feature-card, .service-card, .step, .testimonial-card, .benefit-card, .result-card'
        );

        if ('IntersectionObserver' in window) {
            const animationObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        animationObserver.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            animatedElements.forEach(el => {
                // Set initial state
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
                animationObserver.observe(el);
            });
        }
    }

    // ============================================
    // 3. OPTIMIZE SCROLL EVENT HANDLERS
    // ============================================
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    function throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Optimize navbar scroll effect
    function initOptimizedScroll() {
        const navbar = document.querySelector('nav');
        if (!navbar) return;

        let lastScroll = 0;
        const scrollHandler = throttle(() => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            lastScroll = currentScroll;
        }, 100); // Only run every 100ms

        window.addEventListener('scroll', scrollHandler, { passive: true });
    }

    // ============================================
    // 4. PRELOAD CRITICAL RESOURCES
    // ============================================
    function preloadCriticalResources() {
        // Preload critical images
        const criticalImages = [
            // Add URLs of above-the-fold images here
        ];

        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });

        // Preconnect to external domains
        const domains = [
            'https://cdnjs.cloudflare.com',
            'https://fonts.googleapis.com',
            'https://fonts.gstatic.com'
        ];

        domains.forEach(domain => {
            const link = document.createElement('link');
            link.rel = 'preconnect';
            link.href = domain;
            link.crossOrigin = 'anonymous';
            document.head.appendChild(link);
        });
    }

    // ============================================
    // 5. DEFER NON-CRITICAL OPERATIONS
    // ============================================
    function deferNonCritical() {
        // Defer heavy operations until page is idle
        if ('requestIdleCallback' in window) {
            requestIdleCallback(() => {
                initScrollAnimations();
                initThirdPartyScripts();
            });
        } else {
            setTimeout(() => {
                initScrollAnimations();
                initThirdPartyScripts();
            }, 2000);
        }
    }

    // ============================================
    // 6. OPTIMIZE THIRD-PARTY SCRIPTS
    // ============================================
    function initThirdPartyScripts() {
        // Load Font Awesome icons only when needed
        const icons = document.querySelectorAll('i.fas, i.fab, i.far');
        if (icons.length === 0) {
            // Remove Font Awesome if not used
            const faLinks = document.querySelectorAll('link[href*="font-awesome"]');
            faLinks.forEach(link => link.remove());
        }
    }

    // ============================================
    // 7. SMOOTH SCROLL OPTIMIZATION
    // ============================================
    function initOptimizedSmoothScroll() {
        const anchors = document.querySelectorAll('a[href^="#"]');
        
        anchors.forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (!target) return;
                
                e.preventDefault();
                
                // Use requestAnimationFrame for smooth scrolling
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                const duration = 800;
                let start = null;

                function animation(currentTime) {
                    if (start === null) start = currentTime;
                    const timeElapsed = currentTime - start;
                    const progress = Math.min(timeElapsed / duration, 1);
                    
                    // Easing function
                    const ease = progress < 0.5 
                        ? 2 * progress * progress 
                        : 1 - Math.pow(-2 * progress + 2, 2) / 2;
                    
                    window.scrollTo(0, startPosition + distance * ease);
                    
                    if (timeElapsed < duration) {
                        requestAnimationFrame(animation);
                    }
                }

                requestAnimationFrame(animation);
            });
        });
    }

    // ============================================
    // 8. REDUCE LAYOUT THRASHING
    // ============================================
    function optimizeLayoutReads() {
        // Batch DOM reads and writes
        const elements = document.querySelectorAll('.hero, .section-title');
        
        requestAnimationFrame(() => {
            elements.forEach(el => {
                // Force layout calculation once
                el.offsetHeight;
            });
        });
    }

    // ============================================
    // 9. IMAGE OPTIMIZATION HELPER
    // ============================================
    function optimizeImages() {
        const images = document.querySelectorAll('img');
        
        images.forEach(img => {
            // Add loading="lazy" attribute
            if (!img.loading) {
                img.loading = 'lazy';
            }
            
            // Add decoding="async" for faster decoding
            if (!img.decoding) {
                img.decoding = 'async';
            }
        });
    }

    // ============================================
    // 10. CLEANUP ON PAGE UNLOAD
    // ============================================
    function initCleanup() {
        window.addEventListener('beforeunload', () => {
            // Clear any pending timeouts
            // Remove event listeners if needed
        });
    }

    // ============================================
    // INITIALIZE ALL OPTIMIZATIONS
    // ============================================
    function init() {
        console.log('🚀 Tutorium Performance Optimizations Active');
        
        // Immediate optimizations (critical path)
        preloadCriticalResources();
        optimizeImages();
        initLazyLoading();
        
        // Defer non-critical optimizations
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                initOptimizedScroll();
                initOptimizedSmoothScroll();
                deferNonCritical();
            });
        } else {
            initOptimizedScroll();
            initOptimizedSmoothScroll();
            deferNonCritical();
        }
        
        initCleanup();
    }

    // Start optimizations
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
