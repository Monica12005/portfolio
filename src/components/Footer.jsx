import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
    const footerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Split Title Animation
            const titleWords = footerRef.current.querySelectorAll('.footer-title-word');
            gsap.from(titleWords, {
                y: 100,
                rotateX: -90,
                opacity: 0,
                stagger: 0.1,
                duration: 1.2,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: "top 90%", // Reveal sooner
                }
            });

            // Watermark Animation
            gsap.to(".footer-watermark", {
                xPercent: -20,
                ease: "none",
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                }
            });

            // Entrance animation for form elements
            gsap.from(".footer-text, .footer-input-group, .footer-submit-btn", {
                y: 50,
                opacity: 0,
                stagger: 0.1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".footer-form",
                    start: "top 95%", // Reveal sooner
                }
            });

            // Social icons staggered entrance
            gsap.from(".social-icon-wrapper", {
                scale: 0,
                opacity: 0,
                stagger: 0.05,
                duration: 0.8,
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: ".footer-social-links",
                    start: "top 95%",
                }
            });
        }, footerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="footer-contact-section" ref={footerRef} id="contact">
            <div className="footer-watermark">CONTACT</div>
            <div className="footer-container">
                <h1 className="footer-title">
                    <span className="footer-title-word">Let's</span>{" "}
                    <span className="footer-title-word">build</span>{" "}
                    <span className="footer-title-word accent">something</span>{" "}
                    <span className="footer-title-word">great.</span>
                </h1>
                <p className="footer-text">
                    Have a project in mind? Or just want to say hi?
                    Feel free to reach out and I'll get back to you as soon as possible.
                </p>

                <form className="footer-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="footer-input-group">
                        <label className="footer-label">FULL NAME</label>
                        <input type="text" placeholder="Your Name" required />
                        <div className="footer-input-line"></div>
                    </div>
                    <div className="footer-input-group">
                        <label className="footer-label">EMAIL ADDRESS</label>
                        <input type="email" placeholder="email@example.com" required />
                        <div className="footer-input-line"></div>
                    </div>
                    <div className="footer-input-group">
                        <label className="footer-label">PHONE NUMBER</label>
                        <input type="tel" placeholder="+1 (234) 567 890" />
                        <div className="footer-input-line"></div>
                    </div>
                    <div className="footer-input-group">
                        <textarea placeholder="WHAT'S ON YOUR MIND?" rows="4" required></textarea>
                        <div className="footer-input-line"></div>
                    </div>
                    <button type="submit" className="footer-submit-btn">
                        SEND MESSAGE
                        <div className="btn-sweep"></div>
                    </button>
                </form>

                <div className="footer-social-links">
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon-wrapper">
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.31.975.975 1.247 2.242 1.31 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.31 3.608-.975.975-2.242 1.247-3.608 1.31-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.31-.975-.975-1.247-2.242-1.31-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.334-2.633 1.31-3.608.975-.975 2.242-1.247 3.608-1.31 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-1.35.061-2.27.274-3.076.587-.833.323-1.541.755-2.246 1.46-.706.705-1.137 1.413-1.46 2.246-.313.806-.526 1.725-.587 3.076-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.061 1.35.274 2.27.587 3.076.323.833.755 1.541 1.46 2.246.705.706 1.413 1.137 2.246 1.46.806.313 1.725.526 3.076.587 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.35-.061 2.27-.274 3.076-.587.833-.323 1.541-.755 2.246-1.46.706-.705 1.137-1.413 1.46-2.246.313-.806.526-1.725.587-3.076.058-128.072-1.688.072-4.947.072s-3.667-.014-4.947-.072c-1.35-.061-2.27-.274-3.076-.587-.833-.323-1.541-.755-2.246-1.46-.705-.706-1.413-1.137-2.246-1.46-.806-.313-1.725-.526-3.076-.587-1.28-.058-1.688-.072-4.947-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.209-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.415 0 .79-.168 1.059-.441.268-.269.441-.644.441-1.059 0-.796-.645-1.441-1.441-1.441z" /></svg>
                        <div className="icon-glow" style={{ background: '#e1306c' }}></div>
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-wrapper">
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                        <div className="icon-glow" style={{ background: '#0077b5' }}></div>
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon-wrapper">
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                        <div className="icon-glow" style={{ background: '#1877f2' }}></div>
                    </a>
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon-wrapper">
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                        <div className="icon-glow" style={{ background: '#333' }}></div>
                    </a>
                </div>

                <div className="footer-bottom">
                    &copy; {new Date().getFullYear()} MACRO. BUILT IN NEW YORK.
                </div>
            </div>
        </section>
    );
};

export default Footer;
