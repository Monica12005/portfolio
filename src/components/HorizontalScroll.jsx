import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HorizontalScroll = () => {
    const sectionRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            let mm = gsap.matchMedia();

            mm.add({
                isDesktop: "(min-width: 1101px)",
                isTablet: "(min-width: 769px) and (max-width: 1100px)",
                isMobile: "(max-width: 768px)"
            }, (context) => {
                let { isDesktop, isTablet, isMobile } = context.conditions;

                const container = containerRef.current;
                const sections = gsap.utils.toArray(".horizontal-slide");

                // Set container width dynamically - keep horizontal layout even on mobile
                gsap.set(container, { width: `${sections.length * 100}vw`, flexDirection: 'row' });

                const scrollTween = gsap.to(container, {
                    xPercent: -100 * (sections.length - 1) / sections.length,
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        pin: true,
                        scrub: 1,
                        end: isMobile ? "+=1500" : (isTablet ? "+=2200" : "+=3000"), // Adjusted for tablet
                    }
                });

                // Background Color Changing
                sections.forEach((section) => {
                    ScrollTrigger.create({
                        trigger: section,
                        containerAnimation: scrollTween,
                        start: "left center",
                        end: "right center",
                        onEnter: () => updateBg(section.dataset.bg),
                        onEnterBack: () => updateBg(section.dataset.bg)
                    });
                });

                // Slide 1 Animation
                gsap.fromTo(".slide-1-text",
                    { scale: 1 },
                    {
                        scale: isMobile ? 3 : (isTablet ? 4 : 5), opacity: 0, ease: "none",
                        scrollTrigger: {
                            trigger: ".slide-1", containerAnimation: scrollTween,
                            start: "center center", end: "right center", scrub: true
                        }
                    }
                );

                // Slide 2 Animation
                gsap.fromTo(".slide-2-robot",
                    { scale: isMobile ? 0.3 : 0.4 },
                    {
                        scale: isMobile ? 0.8 : 1.2, ease: "none",
                        scrollTrigger: {
                            trigger: ".slide-2", containerAnimation: scrollTween,
                            start: "left right", end: "right left", scrub: true
                        }
                    }
                );

                // Slide 3 Animation
                gsap.to(".slide-3-img", {
                    y: isMobile ? 20 : 50, ease: "none",
                    scrollTrigger: {
                        trigger: ".slide-3", containerAnimation: scrollTween,
                        start: "left right", end: "right left", scrub: true
                    }
                });
                gsap.fromTo(".slide-3-bg",
                    { scale: 0.9, opacity: 0.8 },
                    {
                        scale: isMobile ? 1.1 : 1.4, opacity: 1, ease: "none",
                        scrollTrigger: {
                            trigger: ".slide-3", containerAnimation: scrollTween,
                            start: "left right", end: "right left", scrub: true
                        }
                    });

                // Slide 4 Animation
                gsap.to(".slide-4-pizza", {
                    rotation: 360, ease: "none",
                    scrollTrigger: {
                        trigger: ".slide-4", containerAnimation: scrollTween,
                        start: "left right", end: "right left", scrub: true
                    }
                });
                gsap.to(".slide-4-statue", {
                    y: isMobile ? -15 : -30, duration: 2.5, repeat: -1, yoyo: true, ease: "power1.inOut"
                });
            });

            // Shared Animations (e.g. infinite rotations that don't depend on scroll position logic as much)
            gsap.to(".slide-2-openai", {
                rotation: 360, repeat: -1, duration: 8, ease: "linear"
            });

        }, sectionRef);

        const updateBg = (color) => {
            const wrapper = document.querySelector('.main-content-wrapper');
            if (wrapper) wrapper.style.backgroundColor = color;
        };

        return () => ctx.revert();
    }, []);

    return (
        <section id="horizontal" ref={sectionRef} style={{ overflow: 'hidden' }}>
            <div ref={containerRef} className="horizontal-slide-container">

                {/* Slide 1: Who ? */}
                <div className="content horizontal-slide slide-1" data-bg="#000000">
                    <h1 className="slide-1-text slide-1-title"><b>WHO?</b></h1>
                </div>

                {/* Slide 2: Half Human - Red */}
                <div className="content horizontal-slide slide-2" data-bg="#ff4b4b">
                    <div className="slide-text-container">
                        <h1 className="slide-title">Half human, half algorithm.</h1>
                        <p className="slide-desc">Spent a year at xAI teaching machines to behave. Kind of.</p>
                    </div>

                    {/* Robot Head Left (Bottom of Text) */}
                    <img src="/final-robot-2.png" alt="Robot" className="slide-2-robot slide-image-abs" />

                    {/* OpenAI Logo Right */}
                    <img src="/openai-scroll.png" alt="OpenAI" className="slide-2-openai slide-image-abs" />
                </div>

                {/* Slide 3: Structured Chaos - Purple */}
                <div className="content horizontal-slide slide-3" data-bg="#a855f7">
                    <div className="slide-3-img-container">
                        <img src="/React icon circling.gif" alt="React" className="slide-3-img logo" />
                    </div>

                    {/* Background Image behind text */}
                    <img src="/chaos-bg.png" alt="Bg" className="slide-3-bg slide-image-abs" />

                    <div className="slide-text-container" style={{ textAlign: 'right' }}>
                        <h1 className="slide-title">Structured chaos.</h1>
                        <p className="slide-desc">From prototype to production — web, APIs, and AI — stack-agnostic by design.</p>
                    </div>
                </div>

                {/* Slide 4: Born in Italy - Blue */}
                <div className="content horizontal-slide slide-4" data-bg="#66f38eff">

                    {/* Pizza Bottom Left */}
                    <img src="/new-pizza.jpg" alt="Pizza" className="slide-4-pizza slide-image-abs" />

                    {/* Text Center/Left */}
                    <div className="slide-text-container slide-4-text">
                        <h1 className="slide-title">Born in Italy, built in New York.</h1>
                        <p className="slide-desc">I believe in good ideas, clean code, and better pasta.</p>
                    </div>

                    {/* Statue Right */}
                    <img src="/new-statue.png" alt="Statue" className="slide-4-statue slide-image-abs" />
                </div>

            </div>
        </section>
    );
};

export default HorizontalScroll;
