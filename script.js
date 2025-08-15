document.addEventListener('DOMContentLoaded', () => {
    const customCursor = document.getElementById('custom-cursor');
    const interactiveElements = 'a, button, input, textarea, .project-card, .skill-badge';

    document.addEventListener('mousemove', (e) => {
        customCursor.style.left = `${e.clientX}px`;
        customCursor.style.top = `${e.clientY}px`;
    });

    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(interactiveElements)) {
            customCursor.classList.add('hovered');
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (!e.target.closest(interactiveElements) || (e.relatedTarget && !e.relatedTarget.closest(interactiveElements))) {
            customCursor.classList.remove('hovered');
        }
    });
    const heroName = document.querySelector('.hero-section h1');
    const tagline = document.querySelector('.hero-section .tagline');
    const originalTagline = tagline.textContent;
    tagline.textContent = ''; 

    
    const activateGlitch = () => {
        heroName.classList.add('glitch-active');
        setTimeout(() => {
            heroName.classList.remove('glitch-active');
        }, 3000); 
    };

    
    const typeText = (element, text, i = 0) => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            setTimeout(() => typeText(element, text, i + 1), 70); 
        } else {
            activateGlitch(); 
        }
    };

    
    setTimeout(() => {
        typeText(tagline, originalTagline);
    }, 1000); 

    
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');

    const observerOptions = {
        root: null, 
        rootMargin: '0px',
        threshold: 0.1 
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); 
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    scrollRevealElements.forEach(el => observer.observe(el));

    
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', (e) => {
            
            e.preventDefault();
            console.log('Form submission simulated!');
            
            
        });
    }

    
});