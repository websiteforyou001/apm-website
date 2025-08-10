        // --- TEAM MODAL CODE (moved to top for reliability) ---
        // Get the modal
        var modal = document.getElementById("myModal");

        // Get the image and insert it inside the modal - use its data attributes
        var img = document.querySelectorAll(".team-member img");
        var modalImg = document.getElementById("img01");

        // Add modal info elements
        var modalName = document.getElementById('modal-name');
        var modalPosition = document.getElementById('modal-position');
        var modalBio = document.getElementById('modal-bio');

        img.forEach(im => {
            im.onclick = function() {
                modal.style.display = "block";
                modalImg.src = this.src;
                modalName.textContent = this.dataset.name;
                modalPosition.textContent = this.dataset.position;
                modalBio.textContent = this.dataset.bio;
            }
        });

        // Get the <span> element that closes the modal
        var span = document.getElementsByClassName("close")[0];

        // When the user clicks on <span> (x), close the modal
        span.onclick = function() { 
            modal.style.display = "none";
        }

        // Also close when clicking outside the image
        modal.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }

        // --- END TEAM MODAL CODE ---

        // Mobile Menu Toggle
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const closeMobileMenu = document.getElementById('closeMobileMenu');
        const mobileMenu = document.querySelector('.mobile-menu');
        
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        closeMobileMenu.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
       // Mobile navigation toggle
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Dropdown functionality
        const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

        dropdownToggles.forEach(toggle => {
            toggle.addEventListener('click', function(e) {
                e.preventDefault();
                const dropdown = this.parentElement;
                dropdown.classList.toggle('active');
            });
        });

        // Close mobile menu when clicking on a link
        const navItems = document.querySelectorAll('.nav-links a:not(.dropdown-toggle)');

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    hamburger.classList.remove('active');
                    navLinks.classList.remove('active');
                }
            });
        });

        // Smooth Scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
                
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
        
        // Navbar Scroll Effect
        const navbar = document.getElementById('mainNav');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('nav-scrolled');
            } else {
                navbar.classList.remove('nav-scrolled');
            }
        });
        
        // Back to Top Button
        const backToTopButton = document.getElementById('backToTop');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopButton.classList.remove('opacity-0', 'invisible');
                backToTopButton.classList.add('opacity-100', 'visible');
            } else {
                backToTopButton.classList.remove('opacity-100', 'visible');
                backToTopButton.classList.add('opacity-0', 'invisible');
            }
        });
        
        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Gallery Modal
        const galleryItems = document.querySelectorAll('.gallery-item');
        const galleryOverlay = document.getElementById('galleryOverlay');
        const galleryImage = document.getElementById('galleryImage');
        const galleryCaption = document.getElementById('galleryCaption');
        const closeGallery = document.getElementById('closeGallery');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        let currentGalleryIndex = 0;
        const galleryImages = Array.from(galleryItems).map(item => {
            const img = item.querySelector('img');
            return {
                src: img.src,
                alt: img.alt
            };
        });
        
        galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                currentGalleryIndex = index;
                updateGallery();
                galleryOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });
        
        closeGallery.addEventListener('click', () => {
            galleryOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
        
        prevBtn.addEventListener('click', () => {
            currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
            updateGallery();
        });
        
        nextBtn.addEventListener('click', () => {
            currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
            updateGallery();
        });
        
        function updateGallery() {
            galleryImage.src = galleryImages[currentGalleryIndex].src;
            galleryImage.alt = galleryImages[currentGalleryIndex].alt;
            galleryCaption.textContent = galleryImages[currentGalleryIndex].alt;
        }
        
        // Keyboard navigation for gallery
        document.addEventListener('keydown', (e) => {
            if (galleryOverlay.classList.contains('active')) {
                if (e.key === 'Escape') {
                    galleryOverlay.classList.remove('active');
                    document.body.style.overflow = '';
                } else if (e.key === 'ArrowLeft') {
                    currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
                    updateGallery();
                } else if (e.key === 'ArrowRight') {
                    currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
                    updateGallery();
                }
            }
        });
        
        // Rotate elements on scroll
        const rotateElements = document.querySelectorAll('.rotate-on-scroll');
        
        const rotateOnScroll = () => {
            rotateElements.forEach(element => {
                const elementPosition = element.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                
                if (elementPosition < windowHeight - 100) {
                    const rotation = (windowHeight - elementPosition) / 20;
                    element.style.transform = `rotate(${Math.min(rotation, 5)}deg)`;
                }
            });
        };
        
        window.addEventListener('scroll', rotateOnScroll);
        
        // Animate testimonial cards on scroll
        const testimonialCards = document.querySelectorAll('.testimonial-card');
        
        const animateOnScroll = () => {
            testimonialCards.forEach(card => {
                const cardPosition = card.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                
                if (cardPosition < windowHeight - 100) {
                    card.classList.add('active');
                }
            });
        };
        
        window.addEventListener('scroll', animateOnScroll);
        
        // Initialize animations on page load
        window.addEventListener('load', () => {
            animateOnScroll();
            rotateOnScroll();
        });

// APM Website JavaScript - Enhanced Functionality
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Smooth scrolling for CTA buttons
    const ctaButtons = document.querySelectorAll('[data-scroll-to]');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-scroll-to');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Form handling functions
    function showMessage(formElement, message, isSuccess = true) {
        // Remove existing messages
        const existingMessage = formElement.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new message
        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message p-3 rounded-lg mb-4 text-center ${
            isSuccess ? 'bg-green-100 text-green-800 border border-green-300' : 'bg-red-100 text-red-800 border border-red-300'
        }`;
        messageDiv.textContent = message;

        // Insert message before the form
        formElement.parentNode.insertBefore(messageDiv, formElement);

        // Auto-remove message after 5 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 5000);
    }

    function resetForm(formElement) {
        formElement.reset();
        // Remove any existing messages
        const existingMessage = formElement.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
    }

    // Registration form handling
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = {
                form_type: 'registration',
                full_name: formData.get('full_name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                dance_experience: formData.get('dance_experience'),
                why_join: formData.get('why_join')
            };

            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Submitting...';
            submitBtn.disabled = true;

            fetch('process_forms.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(result => {
                if (result.success) {
                    showMessage(this, result.message, true);
                    resetForm(this);
                } else {
                    showMessage(this, result.message, false);
                }
            })
            .catch(error => {
                console.error('Error:', error);
                showMessage(this, 'An error occurred. Please try again or contact us directly.', false);
            })
            .finally(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
        });
    }

    // Booking form handling
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = {
                form_type: 'booking',
                org_name: formData.get('org_name'),
                contact_person: formData.get('contact_person'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                event_date: formData.get('event_date'),
                event_time: formData.get('event_time'),
                event_type: formData.get('event_type'),
                duration: formData.get('duration'),
                special_requests: formData.get('special_requests')
            };

            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Submitting...';
            submitBtn.disabled = true;

            fetch('process_forms.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(result => {
                if (result.success) {
                    showMessage(this, result.message, true);
                    resetForm(this);
                } else {
                    showMessage(this, result.message, false);
                }
            })
            .catch(error => {
                console.error('Error:', error);
                showMessage(this, 'An error occurred. Please try again or contact us directly.', false);
            })
            .finally(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
        });
    }

    // Contact form handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = {
                form_type: 'contact',
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject'),
                message: formData.get('message')
            };

            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            fetch('process_forms.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(result => {
                if (result.success) {
                    showMessage(this, result.message, true);
                    resetForm(this);
                } else {
                    showMessage(this, result.message, false);
                }
            })
            .catch(error => {
                console.error('Error:', error);
                showMessage(this, 'An error occurred. Please try again or contact us directly.', false);
            })
            .finally(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
        });
    }

    // Newsletter subscription handling
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = {
                form_type: 'newsletter',
                email: formData.get('email')
            };

            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Subscribing...';
            submitBtn.disabled = true;

            fetch('process_forms.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(result => {
                if (result.success) {
                    showMessage(this, result.message, true);
                    resetForm(this);
                } else {
                    showMessage(this, result.message, false);
                }
            })
            .catch(error => {
                console.error('Error:', error);
                showMessage(this, 'An error occurred. Please try again.', false);
            })
            .finally(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
        });
    }

    // Performance card interactions
    const performanceCards = document.querySelectorAll('.performance-card');
    performanceCards.forEach(card => {
        const learnMoreBtn = card.querySelector('.learn-more-btn');
        const detailsDiv = card.querySelector('.performance-details');
        
        if (learnMoreBtn && detailsDiv) {
            learnMoreBtn.addEventListener('click', function() {
                const isExpanded = detailsDiv.style.display === 'block';
                
                if (isExpanded) {
                    detailsDiv.style.display = 'none';
                    this.textContent = 'Learn More';
                    this.classList.remove('bg-red-600');
                    this.classList.add('bg-red-500');
                } else {
                    detailsDiv.style.display = 'block';
                    this.textContent = 'Show Less';
                    this.classList.remove('bg-red-500');
                    this.classList.add('bg-red-600');
                }
            });
        }
    });

    // Gallery modal functionality
    const galleryImages = document.querySelectorAll('.gallery-image');
    const galleryModal = document.getElementById('galleryModal');
    const modalImage = document.getElementById('modalImage');
    const closeModal = document.querySelector('.close-modal');

    if (galleryImages.length > 0 && galleryModal) {
        galleryImages.forEach(image => {
            image.addEventListener('click', function() {
                if (modalImage) {
                    modalImage.src = this.src;
                    modalImage.alt = this.alt;
                }
                galleryModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            });
        });

        if (closeModal) {
            closeModal.addEventListener('click', function() {
                galleryModal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            });
        }

        // Close modal when clicking outside
        galleryModal.addEventListener('click', function(e) {
            if (e.target === galleryModal) {
                galleryModal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && !galleryModal.classList.contains('hidden')) {
                galleryModal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Mobile navigation toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });

        // Close mobile menu when clicking on a link
        const mobileMenuLinks = mobileMenu.querySelectorAll('a');
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);

    // Observe sections for animation
    const sections = document.querySelectorAll('section, .animate-on-scroll');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Parallax effect for hero section
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroSection.style.transform = `translateY(${rate}px)`;
        });
    }

    // Initialize tooltips for performance cards
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltip = this.getAttribute('data-tooltip');
            if (tooltip) {
                this.setAttribute('title', tooltip);
            }
        });
    });

    // Form validation helpers
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validatePhone(phone) {
        const re = /^[\+]?[1-9][\d]{0,15}$/;
        return re.test(phone.replace(/[\s\-\(\)]/g, ''));
    }

    // Add real-time validation to forms
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.classList.add('border-red-500');
                this.classList.remove('border-gray-300');
            } else {
                this.classList.remove('border-red-500');
                this.classList.add('border-gray-300');
            }
        });
    });

    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value && !validatePhone(this.value)) {
                this.classList.add('border-red-500');
                this.classList.remove('border-gray-300');
            } else {
                this.classList.remove('border-red-500');
                this.classList.add('border-gray-300');
            }
        });
    });

    // Performance counter animation
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }

    // Animate counters when they come into view
    const counterElements = document.querySelectorAll('[data-counter]');
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-counter'));
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counterElements.forEach(counter => {
        counterObserver.observe(counter);
    });

    console.log('APM Website JavaScript loaded successfully!');
});