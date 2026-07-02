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
