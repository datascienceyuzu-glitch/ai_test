// Smooth scroll behavior for navigation
document.addEventListener('DOMContentLoaded', function() {
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Animate cards on scroll
    const cards = document.querySelectorAll('.summary-card, .guideline-item, .product-card, .tactic-item, .takeaway-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Add parallax effect to hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            hero.style.opacity = 1 - (scrolled / window.innerHeight);
        }
    });

    // Add reading progress indicator
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #F4D03F, #E8C12F);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.pageYOffset;
        const progress = (scrolled / documentHeight) * 100;
        progressBar.style.width = progress + '%';
    });

    // Add smooth hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('.summary-card, .numbered-item, .guideline-item, .product-card, .tactic-item, .initiative-card, .takeaway-card');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });

    // Add number counter animation for stats
    const statNumber = document.querySelector('.stat-number');
    if (statNumber) {
        const observerStat = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    entry.target.classList.add('counted');
                    animateNumber(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observerStat.observe(statNumber);
    }

    function animateNumber(element) {
        const target = parseInt(element.textContent);
        const duration = 1500;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                element.textContent = target + '%';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + '%';
            }
        }, 16);
    }

    // Add copy functionality for formulas
    const formulas = document.querySelectorAll('.formula');
    formulas.forEach(formula => {
        formula.style.cursor = 'pointer';
        formula.title = 'Click to copy';
        
        formula.addEventListener('click', function() {
            const text = this.textContent;
            navigator.clipboard.writeText(text).then(function() {
                // Show feedback
                const originalText = formula.textContent;
                formula.textContent = 'Copied!';
                formula.style.color = '#4CAF50';
                
                setTimeout(function() {
                    formula.textContent = originalText;
                    formula.style.color = '';
                }, 1000);
            });
        });
    });

    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowDown') {
            window.scrollBy({ top: 100, behavior: 'smooth' });
        } else if (e.key === 'ArrowUp') {
            window.scrollBy({ top: -100, behavior: 'smooth' });
        } else if (e.key === 'Home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (e.key === 'End') {
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }
    });

    // Add section navigation on scroll
    let currentSection = 0;
    const allSections = Array.from(document.querySelectorAll('.section'));
    
    window.addEventListener('wheel', function(e) {
        // Optional: Add section snapping behavior
        // Uncomment if you want smooth section-by-section scrolling
        /*
        if (Math.abs(e.deltaY) > 50) {
            e.preventDefault();
            if (e.deltaY > 0 && currentSection < allSections.length - 1) {
                currentSection++;
            } else if (e.deltaY < 0 && currentSection > 0) {
                currentSection--;
            }
            allSections[currentSection].scrollIntoView({ behavior: 'smooth' });
        }
        */
    }, { passive: true });

    // Add print functionality
    const printButton = document.createElement('button');
    printButton.innerHTML = '🖨️';
    printButton.title = 'Print Report';
    printButton.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: #F4D03F;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
        z-index: 1000;
        opacity: 0;
    `;
    
    document.body.appendChild(printButton);
    
    // Show print button on scroll
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            printButton.style.opacity = '1';
        } else {
            printButton.style.opacity = '0';
        }
    });
    
    printButton.addEventListener('click', function() {
        window.print();
    });
    
    printButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.3)';
    });
    
    printButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.2)';
    });

    // Add scroll to top button
    const scrollTopButton = document.createElement('button');
    scrollTopButton.innerHTML = '↑';
    scrollTopButton.title = 'Back to Top';
    scrollTopButton.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 5rem;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: #2C2C2C;
        color: white;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
        z-index: 1000;
        opacity: 0;
    `;
    
    document.body.appendChild(scrollTopButton);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            scrollTopButton.style.opacity = '1';
        } else {
            scrollTopButton.style.opacity = '0';
        }
    });
    
    scrollTopButton.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    scrollTopButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.3)';
    });
    
    scrollTopButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.2)';
    });

    // Add lazy loading for images (if any are added later)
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
    
    images.forEach(img => imageObserver.observe(img));

    // Add accessibility: Focus visible styles
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });

    // Add CSS for keyboard navigation
    const style = document.createElement('style');
    style.textContent = `
        body:not(.keyboard-navigation) *:focus {
            outline: none;
        }
        
        .keyboard-navigation *:focus {
            outline: 2px solid #F4D03F;
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(style);

    console.log('MyRealTrip Data-Driven Organization Report loaded successfully! 🚀');
});
