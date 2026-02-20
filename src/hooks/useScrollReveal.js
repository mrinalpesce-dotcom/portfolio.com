import { useEffect, useRef } from 'react';

const useScrollReveal = (options = {}) => {
    const ref = useRef(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: options.threshold || 0.15,
                rootMargin: options.rootMargin || '0px 0px -50px 0px',
            }
        );

        // Observe the container and all children with any reveal class
        const revealElements = element.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
        revealElements.forEach((el) => observer.observe(el));

        // Also observe the container itself if it has any reveal class
        if (element.classList.contains('reveal') || element.classList.contains('reveal-left') || element.classList.contains('reveal-right') || element.classList.contains('reveal-scale')) {
            observer.observe(element);
        }

        return () => observer.disconnect();
    }, [options.threshold, options.rootMargin]);

    return ref;
};

export default useScrollReveal;
