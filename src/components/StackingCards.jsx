import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const StackingCards = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            // INFINITE AUTO SCROLL CAROUSEL
            document.querySelectorAll(".carousel-track").forEach(track => {
                const images = track.querySelectorAll("img");
                let totalWidth = 0;

                images.forEach(img => {
                    totalWidth += img.offsetWidth + 40; // gap
                });

                gsap.to(track, {
                    x: `-${totalWidth / 2}`,
                    duration: 15,
                    ease: "none",
                    repeat: -1
                });

                // Pause on hover
                track.addEventListener("mouseenter", () => gsap.globalTimeline.pause());
                track.addEventListener("mouseleave", () => gsap.globalTimeline.resume());
            });

            // Card Animations
            // Card Animations - DESKTOP & TABLET (Horizontal/Sticky)
            let mm = gsap.matchMedia();
            mm.add("(min-width: 769px)", () => {
                gsap.utils.toArray(".stack-card").forEach((card, index) => {
                    const direction = index % 2 === 0 ? 120 : -120;

                    ScrollTrigger.create({
                        trigger: card,
                        start: "top center",
                        end: "top+=300 center",
                        scrub: true,
                        onUpdate: self => {
                            const p = self.progress;
                            let x = 0;
                            if (p < 0.4) {
                                x = gsap.utils.mapRange(0, 0.4, 0, direction, p);
                            } else if (p < 0.6) {
                                x = direction;
                            } else {
                                x = gsap.utils.mapRange(0.6, 1, direction, 0, p);
                            }
                            gsap.set(card, { x });
                        }

                    });
                });
            });

            // Background Color Animation (Dynamic change to black)
            const wrapper = document.querySelector('.main-content-wrapper');
            if (wrapper) {
                ScrollTrigger.create({
                    trigger: containerRef.current,
                    start: "top center",
                    end: "bottom center",
                    onEnter: () => gsap.to(wrapper, { backgroundColor: "#000", duration: 0.5, overwrite: 'auto' }),
                    onEnterBack: () => gsap.to(wrapper, { backgroundColor: "#000", duration: 0.5, overwrite: 'auto' }),
                    onLeaveBack: () => gsap.to(wrapper, { backgroundColor: "#66f38eff", duration: 0.5, overwrite: 'auto' }) // Revert to previous section color (Green from slide 4)
                });
            }
        },

            containerRef);

        return () => ctx.revert();
    }, []);

    // Helper to render carousel images
    const renderCarousel = () => (
        <div className="carousel">
            <div className="carousel-3d-stage">
                <div className="carousel-track">
                    <img src="/developer-1.jpg" alt="Dev 1" />
                    <img src="/devoloper-2.png" alt="Dev 2" />
                    <img src="/devloper-3.jpg" alt="Dev 3" />

                    {/* DUPLICATE images for seamless loop */}
                    <img src="/devloper-5.jpg" alt="Dev 5" />
                    <img src="/developer-4.jpg" alt="Dev 4" />
                    <img src="/devloper-6.jpg" alt="Dev 6" />
                    <img src="/developer-1.jpg" alt="Dev 1 copy" />
                    <img src="/devoloper-2.png" alt="Dev 2 copy" />
                    <img src="/devloper-3.jpg" alt="Dev 3 copy" />
                </div>
            </div>
        </div>
    );

    // 3D Tilt Effect
    const handleMouseMove = (e) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Calculate rotation (max 15 degrees)
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10; // Inverted for natural tilt
        const rotateY = ((x - centerX) / centerX) * 10;

        // Apply transform directly for performance
        // Note: We are transforming card-body with perspective
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = (e) => {
        const card = e.currentTarget;
        // Reset transform
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
    };

    return (
        <div className="stack-container" ref={containerRef}>
            <div className="stack-header-wrapper">
                <h1 className="stack-header-title"><b>Selected builds.</b></h1>
                <h4 className="stack-header-desc">A small slice of shipped work—production-first, privacy-safe, continuously evolving.</h4>
            </div>

            <ul id="cards">
                <li className="stack-card" id="card1">
                    <div className="card-body text-light" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
                        <h2 className="stack-card-title">BASIC</h2>
                        <p className="stack-card-desc">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy.</p>
                        <span>
                            <button className="btn btn-transparent btn btn-outline-light">  <img src="/icons8-github-25.png" alt="Github" />Repo</button> <button className="btn btn-transparent btn btn-outline-light "><img src="/icons8-youtube-live-24.png" alt="Live" /> live</button>
                        </span>
                        {renderCarousel()}
                    </div>
                </li>

                <li className="stack-card" id="card2">
                    <div className="card-body" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}><h2 className="stack-card-title">RL QUESTION GENERATOR</h2>
                        <p className="stack-card-desc">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy.</p>
                        <span> <button className="btn btn-transparent btn btn-outline-light">  <img src="/icons8-github-25.png" alt="Github" />Repo</button> <button className="btn btn-transparent btn btn-outline-light "><img src="/icons8-youtube-live-24.png" alt="Live" /> live</button></span>
                        {renderCarousel()}
                    </div>
                </li>

                <li className="stack-card" id="card3">
                    <div className="card-body" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}><h2 className="stack-card-title">COST VISA</h2>
                        <p className="stack-card-desc">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy.</p>
                        <span> <button className="btn btn-transparent btn btn-outline-light">  <img src="/icons8-github-25.png" alt="Github" />Repo</button> <button className="btn btn-transparent btn btn-outline-light "><img src="/icons8-youtube-live-24.png" alt="Live" /> live</button></span>
                        {renderCarousel()}
                    </div>
                </li>

                <li className="stack-card" id="card4">
                    <div className="card-body" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}><h2 className="stack-card-title">PORONOMA</h2>
                        <p className="stack-card-desc">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy.</p>
                        <span> <button className="btn btn-transparent btn btn-outline-light">  <img src="/icons8-github-25.png" alt="Github" />Repo</button> <button className="btn btn-transparent btn btn-outline-light "><img src="/icons8-youtube-live-24.png" alt="Live" /> live</button></span>
                        {renderCarousel()}
                    </div>
                </li>
            </ul>
        </div>
    );
};

export default StackingCards;
