import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

const ThemeToggle = () => {
    const [isDark, setIsDark] = useState(true);
    const sunRef = useRef(null);
    const moonRef = useRef(null);
    const btnRef = useRef(null);
    const raysRef = useRef([]);

    useEffect(() => {
        // Set initial state (dark mode — moon visible, sun hidden)
        gsap.set(sunRef.current, { scale: 0, rotation: -180, opacity: 0 });
        gsap.set(moonRef.current, { scale: 1, rotation: 0, opacity: 1 });
    }, []);

    const toggleTheme = () => {
        const tl = gsap.timeline();

        if (isDark) {
            // Switch to light mode: moon out, sun in
            tl.to(moonRef.current, {
                scale: 0,
                rotation: 180,
                opacity: 0,
                duration: 0.35,
                ease: 'back.in(2)',
            })
                .to(
                    sunRef.current,
                    {
                        scale: 1,
                        rotation: 0,
                        opacity: 1,
                        duration: 0.45,
                        ease: 'back.out(2)',
                    },
                    '-=0.15'
                )
                .to(
                    raysRef.current,
                    {
                        scale: 1,
                        opacity: 1,
                        duration: 0.3,
                        stagger: 0.04,
                        ease: 'power2.out',
                    },
                    '-=0.25'
                );

            // Button glow pulse
            gsap.to(btnRef.current, {
                boxShadow: '0 0 25px rgba(255, 180, 50, 0.5), 0 0 50px rgba(255, 180, 50, 0.2)',
                duration: 0.4,
                ease: 'power2.out',
            });

            document.documentElement.setAttribute('data-theme', 'light');
        } else {
            // Switch to dark mode: sun out, moon in
            tl.to(raysRef.current, {
                scale: 0,
                opacity: 0,
                duration: 0.2,
                stagger: 0.02,
                ease: 'power2.in',
            })
                .to(
                    sunRef.current,
                    {
                        scale: 0,
                        rotation: -180,
                        opacity: 0,
                        duration: 0.35,
                        ease: 'back.in(2)',
                    },
                    '-=0.1'
                )
                .to(
                    moonRef.current,
                    {
                        scale: 1,
                        rotation: 0,
                        opacity: 1,
                        duration: 0.45,
                        ease: 'back.out(2)',
                    },
                    '-=0.15'
                );

            // Button glow pulse
            gsap.to(btnRef.current, {
                boxShadow: '0 0 20px rgba(0, 212, 170, 0.3), 0 0 40px rgba(0, 212, 170, 0.1)',
                duration: 0.4,
                ease: 'power2.out',
                onComplete: () => {
                    gsap.to(btnRef.current, {
                        boxShadow: 'none',
                        duration: 0.6,
                    });
                },
            });

            document.documentElement.removeAttribute('data-theme');
        }

        setIsDark(!isDark);
    };

    return (
        <button
            className="theme-toggle"
            onClick={toggleTheme}
            ref={btnRef}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
        >
            <div className="theme-toggle-icons">
                {/* Sun icon */}
                <svg
                    ref={sunRef}
                    className="theme-icon sun-icon"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <circle cx="12" cy="12" r="5" />
                    {/* Sun rays */}
                    <line ref={(el) => (raysRef.current[0] = el)} x1="12" y1="1" x2="12" y2="3" />
                    <line ref={(el) => (raysRef.current[1] = el)} x1="12" y1="21" x2="12" y2="23" />
                    <line ref={(el) => (raysRef.current[2] = el)} x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line ref={(el) => (raysRef.current[3] = el)} x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line ref={(el) => (raysRef.current[4] = el)} x1="1" y1="12" x2="3" y2="12" />
                    <line ref={(el) => (raysRef.current[5] = el)} x1="21" y1="12" x2="23" y2="12" />
                    <line ref={(el) => (raysRef.current[6] = el)} x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line ref={(el) => (raysRef.current[7] = el)} x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>

                {/* Moon icon */}
                <svg
                    ref={moonRef}
                    className="theme-icon moon-icon"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
            </div>
        </button>
    );
};

export default ThemeToggle;
