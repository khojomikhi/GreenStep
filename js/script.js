// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileNavigation();
    initMenuTabs();
    initOrderMethods();
    initOrderForm();
    initContactForm();
    initSmoothScrolling();
    initScrollEffects();
    initImageAnimations();
    initHoverEffects();
    initFormValidation();
    initIntersectionObserver();
    initCounterAnimation();
    initFAQ();
});

// Mobile Navigation Toggle
function initMobileNavigation() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            // Change icon based on state
            const icon = mobileMenuToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('active')) {
                    icon.className = 'fas fa-times';
                } else {
                    icon.className = 'fas fa-bars';
                }
            }
        });

        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                if (icon) {
                    icon.className = 'fas fa-bars';
                }
            });
        });
    }
}

// Menu Category Tabs (for menu.html)
function initMenuTabs() {
    const tabButtons = document.querySelectorAll('.category-tab');
    const menuSections = document.querySelectorAll('.menu-section');
    
    if (tabButtons.length > 0 && menuSections.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const target = this.getAttribute('data-category');
                
                // Remove active class from all buttons and sections
                tabButtons.forEach(btn => btn.classList.remove('active'));
                menuSections.forEach(section => section.classList.remove('active'));
                
                // Add active class to clicked button and target section
                this.classList.add('active');
                const targetSection = document.getElementById(target);
                if (targetSection) {
                    targetSection.classList.add('active');
                }
            });
        });
    }
}

// Order Method Tabs (for order.html)
function initOrderMethods() {
    const methodTabs = document.querySelectorAll('.method-tab');
    const orderMethods = document.querySelectorAll('.order-method');
    
    if (methodTabs.length > 0 && orderMethods.length > 0) {
        methodTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const target = this.getAttribute('data-target');
                
                // Remove active class from all tabs and methods
                methodTabs.forEach(t => t.classList.remove('active'));
                orderMethods.forEach(method => method.classList.remove('active'));
                
                // Add active class to clicked tab and target method
                this.classList.add('active');
                const targetMethod = document.querySelector(`.order-method[data-method="${target}"]`);
                if (targetMethod) {
                    targetMethod.classList.add('active');
                }
            });
        });
    }
}

// Order Form Functionality
function initOrderForm() {
    const orderForm = document.getElementById('orderForm');
    const menuItems = document.querySelectorAll('.menu-item-row input[type="number"]');
    const orderSummary = document.getElementById('orderSummary');
    const totalElement = document.getElementById('totalAmount');
    
    if (orderForm && menuItems.length > 0) {
        // Update order summary when quantities change
        menuItems.forEach(input => {
            input.addEventListener('change', updateOrderSummary);
            input.addEventListener('input', updateOrderSummary);
        });
        
        // Handle form submission
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (validateOrderForm()) {
                // Show loading state
                const submitBtn = orderForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Processing Order...';
                submitBtn.disabled = true;
                
                // Submit form
                submitOrderForm(orderForm)
                    .then(response => {
                        if (response.success) {
                            showAlert('Order submitted successfully! We will contact you soon.', 'success');
                            orderForm.reset();
                            updateOrderSummary();
                        } else {
                            showAlert('Error submitting order. Please try again.', 'error');
                        }
                    })
                    .catch(error => {
                        console.error('Error:', error);
                        showAlert('Error submitting order. Please try again.', 'error');
                    })
                    .finally(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                    });
            }
        });
    }
    
    function updateOrderSummary() {
        if (!orderSummary) return;
        
        let total = 0;
        const summaryItems = [];
        
        menuItems.forEach(input => {
            const quantity = parseInt(input.value) || 0;
            if (quantity > 0) {
                const menuItemRow = input.closest('.menu-item-row');
                const itemName = menuItemRow.querySelector('.item-name').textContent;
                const itemPrice = parseFloat(menuItemRow.querySelector('.item-price').getAttribute('data-price'));
                const itemTotal = quantity * itemPrice;
                
                summaryItems.push({
                    name: itemName,
                    quantity: quantity,
                    price: itemPrice,
                    total: itemTotal
                });
                
                total += itemTotal;
            }
        });
        
        // Update summary display
        orderSummary.innerHTML = '';
        
        if (summaryItems.length === 0) {
            orderSummary.innerHTML = '<p>No items selected</p>';
        } else {
            summaryItems.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.className = 'summary-item';
                itemElement.innerHTML = `
                    <span>${item.name} x${item.quantity}</span>
                    <span>GH₵${item.total.toFixed(2)}</span>
                `;
                orderSummary.appendChild(itemElement);
            });
            
            const totalElement = document.createElement('div');
            totalElement.className = 'summary-item summary-total';
            totalElement.innerHTML = `
                <span><strong>Total:</strong></span>
                <span><strong>GH₵${total.toFixed(2)}</strong></span>
            `;
            orderSummary.appendChild(totalElement);
        }
        
        // Update total amount
        if (totalElement) {
            totalElement.textContent = `GH₵${total.toFixed(2)}`;
        }
    }
    
    function validateOrderForm() {
        const name = document.getElementById('customerName').value.trim();
        const phone = document.getElementById('customerPhone').value.trim();
        const address = document.getElementById('customerAddress').value.trim();
        
        if (!name) {
            showAlert('Please enter your name.', 'error');
            return false;
        }
        
        if (!phone) {
            showAlert('Please enter your phone number.', 'error');
            return false;
        }
        
        if (!address) {
            showAlert('Please enter your delivery address.', 'error');
            return false;
        }
        
        // Check if at least one item is selected
        let hasItems = false;
        menuItems.forEach(input => {
            if (parseInt(input.value) > 0) {
                hasItems = true;
            }
        });
        
        if (!hasItems) {
            showAlert('Please select at least one menu item.', 'error');
            return false;
        }
        
        return true;
    }
    
    function submitOrderForm(form) {
        const formData = new FormData(form);
        
        return fetch('process_order.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .catch(error => {
            console.error('Error:', error);
            throw error;
        });
    }
}

// Contact Form Functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateContactForm()) {
                // Show loading state
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Submit form
                submitContactForm(contactForm)
                    .then(response => {
                        if (response.success) {
                            showAlert('Message sent successfully! We will get back to you soon.', 'success');
                            contactForm.reset();
                        } else {
                            showAlert('Error sending message. Please try again.', 'error');
                        }
                    })
                    .catch(error => {
                        console.error('Error:', error);
                        showAlert('Error sending message. Please try again.', 'error');
                    })
                    .finally(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                    });
            }
        });
    }
    
    function validateContactForm() {
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const message = document.getElementById('contactMessage').value.trim();
        
        if (!name) {
            showAlert('Please enter your name.', 'error');
            return false;
        }
        
        if (!email) {
            showAlert('Please enter your email address.', 'error');
            return false;
        }
        
        if (!isValidEmail(email)) {
            showAlert('Please enter a valid email address.', 'error');
            return false;
        }
        
        if (!message) {
            showAlert('Please enter your message.', 'error');
            return false;
        }
        
        return true;
    }
    
    function submitContactForm(form) {
        const formData = new FormData(form);
        
        return fetch('process_contact.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .catch(error => {
            console.error('Error:', error);
            throw error;
        });
    }
}

// Smooth Scrolling for Anchor Links
function initSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Effects
function initScrollEffects() {
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
}

// Image Loading Animations
function initImageAnimations() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.classList.add('loaded');
        });
        
        // If image is already loaded
        if (img.complete) {
            img.classList.add('loaded');
        }
    });
}

// Hover Effects
function initHoverEffects() {
    const menuItems = document.querySelectorAll('.menu-item-card, .food-item, .contact-card');
    
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Form Validation
function initFormValidation() {
    const inputs = document.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    const required = field.hasAttribute('required');
    
    // Clear previous error
    clearFieldError(field);
    
    // Check if required field is empty
    if (required && !value) {
        showFieldError(field, 'This field is required.');
        return false;
    }
    
    // Email validation
    if (type === 'email' && value && !isValidEmail(value)) {
        showFieldError(field, 'Please enter a valid email address.');
        return false;
    }
    
    // Phone validation
    if (type === 'tel' && value && !isValidPhone(value)) {
        showFieldError(field, 'Please enter a valid phone number.');
        return false;
    }
    
    return true;
}

function showFieldError(field, message) {
    field.classList.add('error');
    
    // Create error message element
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.color = '#e74c3c';
    errorElement.style.fontSize = '0.875rem';
    errorElement.style.marginTop = '0.25rem';
    
    // Insert error message after the field
    field.parentNode.insertBefore(errorElement, field.nextSibling);
}

function clearFieldError(field) {
    field.classList.remove('error');
    
    // Remove error message
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

// Intersection Observer for Scroll Animations
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.food-item, .feature, .value-card, .contact-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Counter Animation for Prices
function initCounterAnimation() {
    const priceElements = document.querySelectorAll('.price');
    
    const priceObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                priceObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    priceElements.forEach(el => {
        priceObserver.observe(el);
    });
}

function animateCounter(element) {
    const text = element.textContent;
    const priceMatch = text.match(/GH₵(\d+(?:\.\d{2})?)/);
    
    if (priceMatch) {
        const targetPrice = parseFloat(priceMatch[1]);
        const startPrice = 0;
        const duration = 1000; // 1 second
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentPrice = startPrice + (targetPrice - startPrice) * easeOutQuart;
            
            element.textContent = text.replace(priceMatch[0], `GH₵${currentPrice.toFixed(2)}`);
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }
        
        requestAnimationFrame(updateCounter);
    }
}

// FAQ Functionality
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const isActive = answer.classList.contains('active');
            
            // Close all other FAQ items
            document.querySelectorAll('.faq-answer').forEach(ans => {
                ans.classList.remove('active');
            });
            
            // Toggle current FAQ item
            if (!isActive) {
                answer.classList.add('active');
            }
        });
    });
}

// Utility Functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

function showAlert(message, type = 'info') {
    // Create alert element
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    // Style the alert
    alert.style.position = 'fixed';
    alert.style.top = '20px';
    alert.style.right = '20px';
    alert.style.padding = '1rem 1.5rem';
    alert.style.borderRadius = '8px';
    alert.style.color = '#fff';
    alert.style.fontWeight = '600';
    alert.style.zIndex = '10000';
    alert.style.maxWidth = '400px';
    alert.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    alert.style.transform = 'translateX(100%)';
    alert.style.transition = 'transform 0.3s ease';
    
    // Set background color based on type
    switch (type) {
        case 'success':
            alert.style.backgroundColor = '#27ae60';
            break;
        case 'error':
            alert.style.backgroundColor = '#e74c3c';
            break;
        case 'warning':
            alert.style.backgroundColor = '#f39c12';
            break;
        default:
            alert.style.backgroundColor = '#3498db';
    }
    
    // Add to page
    document.body.appendChild(alert);
    
    // Animate in
    setTimeout(() => {
        alert.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        alert.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (alert.parentNode) {
                alert.parentNode.removeChild(alert);
            }
        }, 300);
    }, 5000);
}

// WhatsApp Integration
function openWhatsApp(message = '') {
    const phoneNumber = '233598134638'; // Ghana number format
    const defaultMessage = message || 'Hi! I would like to place an order from Green Step Chicken & Pizza.';
    const encodedMessage = encodeURIComponent(defaultMessage);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

// Google Maps Integration
function initGoogleMaps() {
    // This function would be called if Google Maps API is loaded
    // For now, we're using an iframe embed
    const mapContainer = document.querySelector('.map-container iframe');
    if (mapContainer) {
        // Set the map source for Sunyani Fiapre location
        mapContainer.src = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.4!2d-2.8!3d7.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMTgnMDAuMCJOIDLCsDQ4JzAwLjAiVw!5e0!3m2!1sen!2sgh!4v1234567890';
    }
}

// Lazy Loading for Images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// Performance Optimization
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

// Optimize scroll events
const optimizedScrollHandler = debounce(function() {
    initScrollEffects();
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);

// Service Worker Registration (for PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Export functions for global access
window.GSFoods = {
    openWhatsApp,
    showAlert,
    validateField,
    clearFieldError
};
