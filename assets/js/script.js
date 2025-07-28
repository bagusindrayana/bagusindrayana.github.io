// Portfolio Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initTabs();
    initSkillBars();
    initWorkFilter();
    initMasonryLayout();
    initProfileImage();
    initSmoothAnimations();
});

// Tab Functionality
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and panels
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            // Add active class to clicked button and corresponding panel
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
            
            // Trigger skill bar animation if skills tab is opened
            if (targetTab === 'skills') {
                setTimeout(() => {
                    animateSkillBars();
                }, 100);
            }
            
            // Re-layout masonry if work tab is opened
            if (targetTab === 'work') {
                setTimeout(() => {
                    layoutMasonry();
                }, 100);
            }
        });
    });
}

// Skill Bars Animation
function initSkillBars() {
    // Animate skill bars when skills tab is first loaded
    setTimeout(() => {
        animateSkillBars();
    }, 500);
}

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
        const targetWidth = bar.getAttribute('data-width');
        bar.style.setProperty('--target-width', targetWidth + '%');
        
        // Reset animation
        bar.classList.remove('animated');
        
        // Trigger animation
        setTimeout(() => {
            bar.style.width = targetWidth + '%';
            bar.classList.add('animated');
        }, 100);
    });
}

// Work Filter Functionality
function initWorkFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const workItems = document.querySelectorAll('.work-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filterValue = button.getAttribute('data-filter');
            
            // Remove active class from all filter buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Filter work items
            filterWorkItems(filterValue, workItems);
            
            // Re-layout masonry after filtering
            setTimeout(() => {
                layoutMasonry();
            }, 300);
        });
    });
}

function filterWorkItems(filter, items) {
    items.forEach(item => {
        const category = item.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            item.style.display = 'block';
            item.classList.remove('hidden');
            
            // Animate in
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 50);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            
            // Hide after animation
            setTimeout(() => {
                item.style.display = 'none';
                item.classList.add('hidden');
            }, 300);
        }
    });
}

// Masonry Layout
function initMasonryLayout() {
    // Initial layout
    setTimeout(() => {
        layoutMasonry();
    }, 100);
    
    // Re-layout on window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            layoutMasonry();
        }, 250);
    });
}

function layoutMasonry() {
    const grid = document.getElementById('workGrid');
    if (!grid) return;
    
    const items = grid.querySelectorAll('.work-item:not(.hidden)');
    const gridWidth = grid.offsetWidth;
    const itemWidth = 300; // Minimum item width
    const gap = 24; // Gap between items
    
    // Calculate number of columns
    const cols = Math.floor((gridWidth + gap) / (itemWidth + gap));
    const actualItemWidth = (gridWidth - (gap * (cols - 1))) / cols;
    
    // Create column arrays to track heights
    const columnHeights = new Array(cols).fill(0);
    const columnElements = new Array(cols).fill().map(() => []);
    
    // Reset grid styles
    grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    
    // Position items
    items.forEach((item, index) => {
        // Find shortest column
        const shortestColumnIndex = columnHeights.indexOf(Math.min(...columnHeights));
        
        // Add item to shortest column
        columnElements[shortestColumnIndex].push(item);
        
        // Update column height (approximate)
        const itemHeight = item.offsetHeight || 250; // Default height if not loaded
        columnHeights[shortestColumnIndex] += itemHeight + gap;
        
        // Set grid properties for better layout
        item.style.gridColumn = shortestColumnIndex + 1;
        item.style.gridRow = 'auto';
    });
}

// Profile Image Fallback
function initProfileImage() {
    const profileImg = document.getElementById('profileImg');
    
    if (profileImg) {
        profileImg.addEventListener('error', function() {
            // Hide the img element and show the CSS fallback
            this.style.display = 'none';
        });
        
        // Check if image loads successfully
        profileImg.addEventListener('load', function() {
            this.style.display = 'block';
        });
    }
}

// Smooth Animations and Interactions
function initSmoothAnimations() {
    // Add intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.skill-item, .work-item, .certificate-item');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Add smooth hover effects
    addHoverEffects();
    
    // Add typing effect to name (optional)
    addTypingEffect();
}

function addHoverEffects() {
    // Enhanced hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('.social-link, .btn-download, .work-link, .certificate-link');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function addTypingEffect() {
    const nameElement = document.querySelector('.name');
    if (!nameElement) return;
    
    const originalText = nameElement.textContent;
    nameElement.textContent = '';
    
    let i = 0;
    const typeInterval = setInterval(() => {
        nameElement.textContent += originalText.charAt(i);
        i++;
        
        if (i >= originalText.length) {
            clearInterval(typeInterval);
        }
    }, 100);
}

// Utility Functions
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

// Contact Form Handler (if needed)
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Here you would typically send the data to a server
            console.log('Contact form submitted:', data);
            
            // Show success message
            showNotification('Message sent successfully!', 'success');
            
            // Reset form
            this.reset();
        });
    }
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#28a745' : '#007bff'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Dark Mode Toggle (optional feature)
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    
    if (darkModeToggle) {
        // Check for saved dark mode preference
        const isDarkMode = localStorage.getItem('darkMode') === 'true';
        
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
            darkModeToggle.checked = true;
        }
        
        darkModeToggle.addEventListener('change', function() {
            document.body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', this.checked);
        });
    }
}

// Performance Optimization
function optimizeImages() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Add loading="lazy" for better performance
        img.setAttribute('loading', 'lazy');
        
        // Add error handling
        img.addEventListener('error', function() {
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNTAgMTAwTDEyNSA3NUwxNzUgNzVMMTUwIDEwMFoiIGZpbGw9IiNEMUQ1REIiLz4KPC9zdmc+';
        });
    });
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', function() {
    optimizeImages();
});

// Export functions for external use
window.PortfolioJS = {
    initTabs,
    initSkillBars,
    initWorkFilter,
    initMasonryLayout,
    animateSkillBars,
    layoutMasonry,
    showNotification
};