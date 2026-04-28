// Simple script for the landing page
document.addEventListener('DOMContentLoaded', () => {
    // Add simple entrance animations
    const elements = document.querySelectorAll('.hero-content, .mockup-window, .feature-card');
    
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 100 * index);
    });
});
