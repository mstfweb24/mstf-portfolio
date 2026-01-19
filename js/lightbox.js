/* ============================================
   MSTF Graphics Portfolio - Lightbox Gallery
   ============================================ */

const lightbox = {
    element: null,
    img: null,
    isOpen: false,

    // Initialize lightbox
    init: function() {
        this.element = document.getElementById('lightbox');
        this.img = document.getElementById('lightbox-img');

        if (!this.element || !this.img) return;

        this.bindEvents();
    },

    // Bind all events
    bindEvents: function() {
        // Portfolio zoom buttons
        const zoomBtns = document.querySelectorAll('.portfolio-zoom');
        zoomBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const src = btn.getAttribute('data-src');
                if (src) {
                    this.open(src);
                }
            });
        });

        // Close button
        const closeBtn = this.element.querySelector('.lightbox-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.close());
        }

        // Close on background click
        this.element.addEventListener('click', (e) => {
            if (e.target === this.element) {
                this.close();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });

        // Navigation with arrow keys
        document.addEventListener('keydown', (e) => {
            if (!this.isOpen) return;

            if (e.key === 'ArrowLeft') {
                this.navigate(-1);
            } else if (e.key === 'ArrowRight') {
                this.navigate(1);
            }
        });

        // Touch/swipe support
        this.addSwipeSupport();
    },

    // Open lightbox
    open: function(src) {
        this.img.src = src;
        this.element.classList.add('active');
        this.isOpen = true;
        document.body.style.overflow = 'hidden';

        // Store current image index for navigation
        const allImages = document.querySelectorAll('.portfolio-zoom');
        allImages.forEach((btn, index) => {
            if (btn.getAttribute('data-src') === src) {
                this.currentIndex = index;
            }
        });
    },

    // Close lightbox
    close: function() {
        this.element.classList.remove('active');
        this.isOpen = false;
        document.body.style.overflow = '';

        // Clear image after animation
        setTimeout(() => {
            this.img.src = '';
        }, 300);
    },

    // Navigate between images
    navigate: function(direction) {
        const allImages = document.querySelectorAll('.portfolio-zoom:not(.hidden *)');
        const visibleImages = Array.from(allImages).filter(btn => {
            const item = btn.closest('.portfolio-item');
            return item && !item.classList.contains('hidden');
        });

        if (visibleImages.length === 0) return;

        // Find current index in visible images
        let currentVisibleIndex = -1;
        visibleImages.forEach((btn, index) => {
            if (btn.getAttribute('data-src') === this.img.src) {
                currentVisibleIndex = index;
            }
        });

        if (currentVisibleIndex === -1) return;

        // Calculate new index
        let newIndex = currentVisibleIndex + direction;

        if (newIndex < 0) {
            newIndex = visibleImages.length - 1;
        } else if (newIndex >= visibleImages.length) {
            newIndex = 0;
        }

        // Load new image
        const newSrc = visibleImages[newIndex].getAttribute('data-src');
        if (newSrc) {
            // Add fade effect
            this.img.style.opacity = '0';
            setTimeout(() => {
                this.img.src = newSrc;
                this.img.style.opacity = '1';
            }, 150);
        }
    },

    // Add swipe support for touch devices
    addSwipeSupport: function() {
        let touchStartX = 0;
        let touchEndX = 0;
        const minSwipeDistance = 50;

        this.element.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        this.element.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX, minSwipeDistance);
        }, { passive: true });
    },

    // Handle swipe gesture
    handleSwipe: function(startX, endX, minDistance) {
        const distance = endX - startX;

        if (Math.abs(distance) < minDistance) return;

        if (distance > 0) {
            // Swipe right - previous image
            this.navigate(-1);
        } else {
            // Swipe left - next image
            this.navigate(1);
        }
    }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', function() {
    lightbox.init();
});
