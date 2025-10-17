// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add fade-in class to elements and observe them
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = [
        '.about-text',
        '.about-stats',
        '.course-card',
        '.contact-info',
        '.contact-cta'
    ];

    elementsToAnimate.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            el.classList.add('fade-in');
            observer.observe(el);
        });
    });
});

// Counter animation for statistics
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                if (target % 1 === 0) {
                    counter.textContent = Math.floor(current);
                } else {
                    counter.textContent = current.toFixed(1);
                }
                setTimeout(updateCounter, 20);
            } else {
                if (target % 1 === 0) {
                    counter.textContent = target;
                } else {
                    counter.textContent = target.toFixed(1);
                }
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.about-stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroBg = document.querySelector('.hero-bg-image');
    const aboutBg = document.querySelector('.about-bg-image');
    
    if (hero && heroBg) {
        heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
    
    if (aboutBg) {
        aboutBg.style.transform = `translateY(${scrolled * -0.2}px)`;
    }
});

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 150);
        }, 1000);
    }
});

// Course card hover effects
document.addEventListener('DOMContentLoaded', () => {
    const courseCards = document.querySelectorAll('.course-card');
    
    courseCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Image loading and lazy loading
function initImageLoading() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Add loading animation
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        img.addEventListener('load', () => {
            img.style.opacity = '1';
        });
        
        img.addEventListener('error', () => {
            img.style.opacity = '1';
            // Fallback for failed images
            if (img.src.includes('picsum.photos')) {
                img.src = `https://picsum.photos/${img.width || 400}/${img.height || 300}?random=${Math.floor(Math.random() * 1000)}`;
            }
        });
    });
}

// Initialize image loading when DOM is ready
document.addEventListener('DOMContentLoaded', initImageLoading);

// Image hover effects
function initImageHoverEffects() {
    const profileImage = document.querySelector('.profile-image');
    const statImages = document.querySelectorAll('.stat-img');
    const courseImages = document.querySelectorAll('.course-bg-image');
    
    if (profileImage) {
        profileImage.addEventListener('mouseenter', () => {
            profileImage.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        profileImage.addEventListener('mouseleave', () => {
            profileImage.style.transform = 'scale(1) rotate(0deg)';
        });
    }
    
    statImages.forEach(img => {
        img.addEventListener('mouseenter', () => {
            img.style.transform = 'scale(1.2)';
        });
        
        img.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1)';
        });
    });
    
    courseImages.forEach(img => {
        img.addEventListener('mouseenter', () => {
            img.style.filter = 'brightness(1.2) contrast(1.1)';
        });
        
        img.addEventListener('mouseleave', () => {
            img.style.filter = 'brightness(1) contrast(1)';
        });
    });
}

// Initialize image hover effects
document.addEventListener('DOMContentLoaded', initImageHoverEffects);

// Active navigation link highlighting
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// Add CSS for active nav link
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #2563eb !important;
    }
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// Scroll to top button
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: #2563eb;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 18px;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);
    `;
    
    document.body.appendChild(button);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top when clicked
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effects
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'scale(1.1)';
        button.style.background = '#1d4ed8';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1)';
        button.style.background = '#2563eb';
    });
}

// Initialize scroll to top button
document.addEventListener('DOMContentLoaded', createScrollToTopButton);

// Loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Add loaded class styles
    const loadedStyle = document.createElement('style');
    loadedStyle.textContent = `
        body {
            opacity: 0;
            transition: opacity 0.5s ease;
        }
        body.loaded {
            opacity: 1;
        }
    `;
    document.head.appendChild(loadedStyle);
});

// Form validation (if contact form is added later)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Add smooth reveal animation for elements
function addRevealAnimation() {
    const revealElements = document.querySelectorAll('.section-title, .section-subtitle');
    
    revealElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

document.addEventListener('DOMContentLoaded', addRevealAnimation);

// Performance optimization: Debounce scroll events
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

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(() => {
    updateActiveNavLink();
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Video Control Functions
let isVideoPlaying = true;
let isVideoMuted = true;

function toggleVideo() {
    const video = document.querySelector('.hero-bg-video');
    const playPauseIcon = document.getElementById('playPauseIcon');
    
    if (isVideoPlaying) {
        video.pause();
        playPauseIcon.className = 'fas fa-play';
        isVideoPlaying = false;
    } else {
        video.play();
        playPauseIcon.className = 'fas fa-pause';
        isVideoPlaying = true;
    }
}

function toggleMute() {
    const video = document.querySelector('.hero-bg-video');
    const muteIcon = document.getElementById('muteIcon');
    
    if (isVideoMuted) {
        video.muted = false;
        muteIcon.className = 'fas fa-volume-mute';
        isVideoMuted = false;
    } else {
        video.muted = true;
        muteIcon.className = 'fas fa-volume-up';
        isVideoMuted = true;
    }
}

// Video Loading and Error Handling
function initVideo() {
    const video = document.querySelector('.hero-bg-video');
    const fallbackImage = document.querySelector('.hero-bg-image');
    
    if (video) {
        // Add loading class
        video.classList.add('loading');
        
        // Video loaded successfully
        video.addEventListener('loadeddata', () => {
            video.classList.remove('loading');
            video.classList.add('loaded');
        });
        
        // Video error - show fallback image
        video.addEventListener('error', () => {
            video.classList.add('error');
            fallbackImage.style.display = 'block';
        });
        
        // Ensure video is muted for autoplay
        video.muted = true;
        
        // Handle visibility change (pause when tab is not visible)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                video.pause();
            } else if (isVideoPlaying) {
                video.play();
            }
        });
        
        // Pause video when user scrolls away from hero section
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (isVideoPlaying) {
                        video.play();
                    }
                } else {
                    video.pause();
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(document.querySelector('.hero'));
    }
}

// Initialize video when DOM is ready
document.addEventListener('DOMContentLoaded', initVideo);

// Image preloading for better performance
function preloadImages() {
    const imageUrls = [
        'https://picsum.photos/1920/1080?random=1',
        'https://picsum.photos/300/300?random=2',
        'https://picsum.photos/600/400?random=3',
        'https://picsum.photos/600/400?random=4',
        'https://picsum.photos/1920/1080?random=5',
        'https://picsum.photos/150/150?random=6',
        'https://picsum.photos/150/150?random=7',
        'https://picsum.photos/150/150?random=8',
        'https://picsum.photos/1920/1080?random=9'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Preload images on page load
window.addEventListener('load', preloadImages);

// Add CSS transitions for images
const imageStyle = document.createElement('style');
imageStyle.textContent = `
    .profile-image,
    .stat-img,
    .course-bg-image {
        transition: transform 0.3s ease, filter 0.3s ease;
    }
    
    .profile-image {
        transition: transform 0.3s ease, filter 0.3s ease;
    }
    
    .stat-img {
        transition: transform 0.3s ease;
    }
    
    .course-bg-image {
        transition: transform 0.3s ease, filter 0.3s ease;
    }
`;
document.head.appendChild(imageStyle);
