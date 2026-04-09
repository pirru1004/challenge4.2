document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for scroll animations
    const reviewItems = document.querySelectorAll('.review-item');
    const reviewSummary = document.querySelector('.review-summary');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: unobserve after showing
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    reviewItems.forEach((item, index) => {
        // Stagger the animation slightly for a cool effect
        setTimeout(() => {
            observer.observe(item);
        }, index * 200);
    });

    setTimeout(() => {
        if(reviewSummary) observer.observe(reviewSummary);
    }, reviewItems.length * 200 + 200);

    // 2. Hover Interactions linking Reviews to Abstract text
    reviewItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const targetId = item.getAttribute('data-trigger');
            const targetSpan = document.querySelector(`.highlight-target[data-target="${targetId}"]`);
            
            if (targetSpan) {
                // Remove existing active classes just in case
                targetSpan.classList.remove('highlight-active-1', 'highlight-active-2', 'highlight-active-3');
                
                // Add the specific active class based on the trigger
                if (targetId === 'weakness-1') targetSpan.classList.add('highlight-active-1');
                if (targetId === 'weakness-2') targetSpan.classList.add('highlight-active-2');
                if (targetId === 'weakness-3') targetSpan.classList.add('highlight-active-3');
            }
        });

        item.addEventListener('mouseleave', () => {
            const targetId = item.getAttribute('data-trigger');
            const targetSpan = document.querySelector(`.highlight-target[data-target="${targetId}"]`);
            
            if (targetSpan) {
                targetSpan.classList.remove('highlight-active-1', 'highlight-active-2', 'highlight-active-3');
            }
        });
    });
});
