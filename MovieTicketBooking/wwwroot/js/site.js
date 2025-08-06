// wwwroot/js/site.js

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // Auto-dismiss alerts after 5 seconds
    const alerts = document.querySelectorAll('.alert:not(.alert-permanent)');
    alerts.forEach(function (alert) {
        setTimeout(function () {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }, 5000);
    });

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Loading states for buttons
    const submitButtons = document.querySelectorAll('button[type="submit"]');
    submitButtons.forEach(function (button) {
        button.addEventListener('click', function (e) {
            const form = this.closest('form');
            if (form && form.checkValidity()) {
                showButtonLoading(this);
            }
        });
    });

    // Form validation enhancement
    const forms = document.querySelectorAll('form');
    forms.forEach(function (form) {
        form.addEventListener('submit', function (e) {
            if (!form.checkValidity()) {
                e.preventDefault();
                e.stopPropagation();
            }
            form.classList.add('was-validated');
        });

        // Real-time validation feedback
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(function (input) {
            input.addEventListener('blur', function () {
                if (this.checkValidity()) {
                    this.classList.remove('is-invalid');
                    this.classList.add('is-valid');
                } else {
                    this.classList.remove('is-valid');
                    this.classList.add('is-invalid');
                }
            });
        });
    });

    // Movie card hover effects
    const movieCards = document.querySelectorAll('.movie-card');
    movieCards.forEach(function (card) {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-8px)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });

    // Seat selection calculator (for booking page)
    const seatSelector = document.getElementById('numberOfSeats');
    if (seatSelector) {
        seatSelector.addEventListener('change', function () {
            updateTotalPrice();
            updateSeatSelection();
        });
    }

    // Phone number formatting
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(function (input) {
        input.addEventListener('input', function () {
            this.value = formatPhoneNumber(this.value);
        });
    });

    // Initialize tooltips if Bootstrap is available
    if (typeof bootstrap !== 'undefined' && bootstrap.Tooltip) {
        const tooltipElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
        tooltipElements.forEach(function (element) {
            new bootstrap.Tooltip(element);
        });
    }

    // Search functionality (if search input exists)
    const searchInput = document.getElementById('movieSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            filterMovies(this.value);
        });
    }

    // Back to top button functionality
    createBackToTopButton();

    // Initialize lazy loading for images
    initializeLazyLoading();

    // Prevent double form submission
    preventDoubleSubmission();

    // Initialize countdown timers for showtimes
    initializeCountdownTimers();
});

// Function to show loading state on buttons
function showButtonLoading(button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="loading-spinner"></span> Processing...';
    button.disabled = true;

    // Restore button after 10 seconds as failsafe
    setTimeout(function () {
        button.innerHTML = originalText;
        button.disabled = false;
    }, 10000);
}

// Function to update total price in booking form
function updateTotalPrice() {
    const seatSelector = document.getElementById('numberOfSeats');
    const totalAmountDiv = document.getElementById('totalAmount');
    const totalPriceSpan = document.getElementById('totalPrice');

    if (seatSelector && totalAmountDiv && totalPriceSpan) {
        const numberOfSeats = parseInt(seatSelector.value) || 0;
        const pricePerTicket = parseFloat(seatSelector.dataset.price) || 0;

        if (numberOfSeats > 0) {
            const totalPrice = (numberOfSeats * pricePerTicket).toFixed(2);
            totalPriceSpan.textContent = totalPrice;
            totalAmountDiv.style.display = 'block';
            totalAmountDiv.classList.add('animate__animated', 'animate__fadeIn');
        } else {
            totalAmountDiv.style.display = 'none';
        }
    }
}

// Function to update seat selection visual feedback
function updateSeatSelection() {
    const seatSelector = document.getElementById('numberOfSeats');
    const seatInfo = document.getElementById('seatSelectionInfo');

    if (seatSelector && seatInfo) {
        const selectedSeats = parseInt(seatSelector.value) || 0;
        if (selectedSeats > 0) {
            seatInfo.innerHTML = `<i class="fas fa-chair"></i> ${selectedSeats} seat(s) selected`;
            seatInfo.classList.add('text-success');
        } else {
            seatInfo.innerHTML = '';
            seatInfo.classList.remove('text-success');
        }
    }
}

// Function to format phone numbers
function formatPhoneNumber(phoneNumber) {
    // Remove all non-numeric characters
    const cleaned = phoneNumber.replace(/\D/g, '');

    // Format as (XXX) XXX-XXXX
    if (cleaned.length >= 10) {
        return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
    } else if (cleaned.length >= 6) {
        return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    } else if (cleaned.length >= 3) {
        return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
    } else {
        return cleaned;
    }
}

// Function to filter movies (search functionality)
function filterMovies(searchTerm) {
    const movieCards = document.querySelectorAll('.movie-card');
    const searchTermLower = searchTerm.toLowerCase();

    movieCards.forEach(function (card) {
        const title = card.querySelector('.movie-title').textContent.toLowerCase();
        const genre = card.querySelector('.movie-meta .badge') ?
            card.querySelector('.movie-meta .badge').textContent.toLowerCase() : '';

        if (title.includes(searchTermLower) || genre.includes(searchTermLower)) {
            card.style.display = 'block';
            card.classList.add('animate__animated', 'animate__fadeIn');
        } else {
            card.style.display = 'none';
        }
    });

    // Show "no results" message if no movies are visible
    const visibleCards = document.querySelectorAll('.movie-card[style*="block"]');
    const noResultsMsg = document.getElementById('noResultsMessage');

    if (visibleCards.length === 0) {
        if (!noResultsMsg) {
            const message = document.createElement('div');
            message.id = 'noResultsMessage';
            message.className = 'col-12 text-center my-5';
            message.innerHTML = `
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h4>No movies found</h4>
                <p class="text-muted">Try adjusting your search terms</p>
            `;
            document.querySelector('.row').appendChild(message);
        }
    } else {
        if (noResultsMsg) {
            noResultsMsg.remove();
        }
    }
}

// Function to create back to top button
function createBackToTopButton() {
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTopButton.className = 'btn btn-primary back-to-top';
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        display: none;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;

    document.body.appendChild(backToTopButton);

    // Show/hide button based on scroll position
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            backToTopButton.style.display = 'block';
        } else {
            backToTopButton.style.display = 'none';
        }
    });

    // Scroll to top when clicked
    backToTopButton.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Function to initialize lazy loading for images
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(function (img) {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for browsers without IntersectionObserver
        images.forEach(function (img) {
            img.src = img.dataset.src;
        });
    }
}

// Function to prevent double form submission
function preventDoubleSubmission() {
    const forms = document.querySelectorAll('form');

    forms.forEach(function (form) {
        let submitted = false;

        form.addEventListener('submit', function (e) {
            if (submitted) {
                e.preventDefault();
                return false;
            }

            submitted = true;

            // Reset after 5 seconds as failsafe
            setTimeout(function () {
                submitted = false;
            }, 5000);
        });
    });
}

// Function to initialize countdown timers for showtimes
function initializeCountdownTimers() {
    const countdownElements = document.querySelectorAll('[data-countdown]');

    countdownElements.forEach(function (element) {
        const targetDate = new Date(element.dataset.countdown);

        function updateCountdown() {
            const now = new Date().getTime();
            const distance = targetDate.getTime() - now;

            if (distance < 0) {
                element.innerHTML = '<span class="text-muted">Show Started</span>';
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

            if (days > 0) {
                element.innerHTML = `<i class="fas fa-clock"></i> ${days}d ${hours}h ${minutes}m`;
            } else if (hours > 0) {
                element.innerHTML = `<i class="fas fa-clock"></i> ${hours}h ${minutes}m`;
            } else {
                element.innerHTML = `<i class="fas fa-clock"></i> ${minutes}m`;
            }
        }

        updateCountdown();
        setInterval(updateCountdown, 60000); // Update every minute
    });
}

// Function to validate email format
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Function to validate phone number
function validatePhone(phone) {
    const re = /^\(\d{3}\)\s\d{3}-\d{4}$/;
    return re.test(phone);
}

// Function to show toast notifications
function showToast(message, type = 'info') {
    // Create toast container if it doesn't exist
    let toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toastContainer';
        toastContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1050;
        `;
        document.body.appendChild(toastContainer);
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.className = `alert alert-${type} alert-dismissible fade show`;
    toast.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;

    toastContainer.appendChild(toast);

    // Auto-remove after 5 seconds
    setTimeout(function () {
        if (toast.parentNode) {
            toast.remove();
        }
    }, 5000);
}

// Function to handle booking form submission
function handleBookingSubmission(form) {
    const customerName = form.querySelector('#customerName').value;
    const customerEmail = form.querySelector('#customerEmail').value;
    const customerPhone = form.querySelector('#customerPhone').value;
    const numberOfSeats = form.querySelector('#numberOfSeats').value;

    // Validate all fields
    if (!customerName || !customerEmail || !customerPhone || !numberOfSeats) {
        showToast('Please fill in all required fields', 'danger');
        return false;
    }

    if (!validateEmail(customerEmail)) {
        showToast('Please enter a valid email address', 'danger');
        return false;
    }

    if (!validatePhone(customerPhone)) {
        showToast('Please enter a valid phone number', 'danger');
        return false;
    }

    return true;
}

// Function to handle movie rating display
function displayRating(rating) {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
        stars.push('<i class="fas fa-star text-warning"></i>');
    }

    if (hasHalfStar) {
        stars.push('<i class="fas fa-star-half-alt text-warning"></i>');
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars.push('<i class="far fa-star text-warning"></i>');
    }

    return stars.join(' ');
}

// Function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Function to format date
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(new Date(date));
}

// Export functions for use in other scripts
window.MovieBookingUtils = {
    showToast,
    validateEmail,
    validatePhone,
    formatCurrency,
    formatDate,
    displayRating,
    handleBookingSubmission
};