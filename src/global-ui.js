/**
 * Marias Store - Global UI & UX Enhancements
 * Handles responsive navigation, scroll indicators, page scroll-to-top, and micro-interactions.
 */

// Inject CSS required for the mobile menu, scroll indicator, and scroll-to-top button dynamically
const injectGlobalUIStyles = () => {
    if (document.getElementById('global-ui-styles')) return;

    const style = document.createElement('style');
    style.id = 'global-ui-styles';
    style.textContent = `
        /* Reading Progress Bar */
        .reading-progress-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 4px;
            background: transparent;
            z-index: 1001;
            pointer-events: none;
        }
        .reading-progress-bar {
            height: 100%;
            width: 0%;
            background: var(--gradient-primary);
            transition: width 0.1s ease-out;
            border-radius: 0 var(--border-radius-pill) var(--border-radius-pill) 0;
            box-shadow: var(--shadow-glow);
        }

        /* Mobile Menu Toggle Button */
        .mobile-nav-toggle {
            display: none;
            flex-direction: column;
            justify-content: space-around;
            width: 30px;
            height: 21px;
            background: transparent;
            border: none;
            cursor: pointer;
            padding: 0;
            z-index: 1010;
        }
        .mobile-nav-toggle span {
            width: 30px;
            height: 3px;
            background-color: var(--color-primary);
            border-radius: 99px;
            transition: all var(--transition-normal);
            transform-origin: 1px;
        }
        
        /* Floating Scroll to Top */
        .scroll-to-top {
            position: fixed;
            bottom: -60px;
            right: 24px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: var(--gradient-primary);
            color: var(--color-white);
            border: none;
            box-shadow: var(--shadow-glow);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.25rem;
            z-index: 99;
            transition: all var(--transition-normal);
            opacity: 0;
            pointer-events: none;
        }
        .scroll-to-top.visible {
            bottom: 24px;
            opacity: 1;
            pointer-events: auto;
        }
        .scroll-to-top:hover {
            transform: translateY(-5px) scale(1.05);
            box-shadow: 0 12px 35px -5px rgba(216, 27, 96, 0.4);
        }

        /* Scrolled Header Styling */
        .site-header.is-scrolled {
            padding: 0.6rem 0;
            background: rgba(255, 255, 255, 0.92);
            box-shadow: var(--shadow-soft);
        }

        /* Mobile Nav Drawer overlay background */
        .nav-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(30, 14, 20, 0.4);
            backdrop-filter: blur(4px);
            z-index: 90;
            opacity: 0;
            pointer-events: none;
            transition: opacity var(--transition-normal);
        }
        .nav-overlay.active {
            opacity: 1;
            pointer-events: auto;
        }

        /* Mobile Responsive Navigation Styles */
        @media (max-width: 768px) {
            .mobile-nav-toggle {
                display: flex;
            }
            .site-nav {
                position: fixed;
                top: 0;
                right: -320px;
                width: 280px;
                height: 100vh;
                background: var(--color-surface);
                box-shadow: -10px 0 30px rgba(136, 14, 79, 0.08);
                z-index: 95;
                display: flex;
                flex-direction: column;
                padding: 6rem 2rem 2rem;
                transition: right var(--transition-normal);
                box-sizing: border-box;
                border-left: 1px solid var(--color-border);
            }
            .site-nav.active {
                right: 0;
            }
            .site-nav ul {
                flex-direction: column;
                align-items: flex-start;
                gap: 1.8rem;
                width: 100%;
            }
            .site-nav a {
                font-size: 1.15rem;
                width: 100%;
                display: block;
                padding: 0.5rem 0;
            }
            
            /* Hamburger animations */
            .mobile-nav-toggle.open span:nth-child(1) {
                transform: rotate(45deg);
            }
            .mobile-nav-toggle.open span:nth-child(2) {
                opacity: 0;
                transform: translateX(10px);
            }
            .mobile-nav-toggle.open span:nth-child(3) {
                transform: rotate(-45deg);
            }
        }
    `;
    document.head.appendChild(style);
};

// Initialize UI elements
const initUI = () => {
    injectGlobalUIStyles();

    // 1. Reading Progress Bar
    const progressBarContainer = document.createElement('div');
    progressBarContainer.className = 'reading-progress-container';
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress-bar';
    progressBarContainer.appendChild(progressBar);
    document.body.appendChild(progressBarContainer);

    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
        progressBar.style.width = scrolled + '%';
    });

    // 2. Sticky Header Scroll transition
    const header = document.querySelector('.site-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('is-scrolled');
            } else {
                header.classList.remove('is-scrolled');
            }
        });
    }

    // 3. Mobile Navigation Drawer & Hamburger Toggle
    const headerContainer = document.querySelector('.site-header .container');
    const siteNav = document.querySelector('.site-nav');
    
    if (headerContainer && siteNav) {
        // Create hamburger button
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'mobile-nav-toggle';
        toggleBtn.setAttribute('aria-label', 'Menu de navegação');
        toggleBtn.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;
        headerContainer.appendChild(toggleBtn);

        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'nav-overlay';
        document.body.appendChild(overlay);

        const toggleMenu = () => {
            const isOpen = siteNav.classList.toggle('active');
            toggleBtn.classList.toggle('open', isOpen);
            overlay.classList.toggle('active', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : ''; // Prevent scroll when open
        };

        toggleBtn.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', toggleMenu);

        // Close menu when clicking links
        const navLinks = siteNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (siteNav.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });
    }

    // 4. Scroll to Top Floating Button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.className = 'scroll-to-top';
    scrollTopBtn.setAttribute('aria-label', 'Voltar ao topo');
    scrollTopBtn.innerHTML = '↑';
    document.body.appendChild(scrollTopBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 5. Add animation classes to elements as they scroll into view (AOS-like)
    const fadeElements = document.querySelectorAll('.card, article h2, .info-box, .category-grid');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target); // Trigger once
                }
            });
        }, {
            threshold: 0.05,
            rootMargin: '0px 0px -50px 0px'
        });

        // Inject animation styles
        const animStyles = document.createElement('style');
        animStyles.textContent = `
            .card, article h2, .info-box, .category-grid {
                opacity: 0;
                transform: translateY(20px);
                transition: opacity 0.6s cubic-bezier(0.25, 1, 0.5, 1), transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
            }
            .card.animate-in, article h2.animate-in, .info-box.animate-in, .category-grid.animate-in {
                opacity: 1;
                transform: translateY(0);
            }
        `;
        document.head.appendChild(animStyles);

        fadeElements.forEach(el => observer.observe(el));
    } else {
        // Fallback for older browsers
        fadeElements.forEach(el => el.style.opacity = '1');
    }
};

// Run setup when content is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUI);
} else {
    initUI();
}
