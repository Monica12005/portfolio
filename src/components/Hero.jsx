// import React, { useEffect } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// gsap.registerPlugin(ScrollTrigger);

// const Hero = () => {
//     useEffect(() => {
//         let ctx = gsap.context(() => {

//             // 1. Initial State (Hidden)
//             gsap.set(".hero-img", { opacity: 0, y: 50, scale: 1 });
//             gsap.set(".hero-text", { opacity: 0, x: -100 }); // Start from left

//             // 2. Entrance Timeline
//             const tl = gsap.timeline();

//             tl.to(".hero-img", {
//                 opacity: 1,
//                 y: 0,
//                 duration: 1.4,
//                 ease: "power4.out"
//             })
//                 .to(".hero-text", {
//                     opacity: 1,
//                     x: 0, // Move to natural position
//                     duration: 1.5,
//                     ease: "power3.out"
//                 }, "-=1.0"); // Overlap with image

//             // 3. Scroll Effect (Blur)
//             gsap.to(".hero-img", {
//                 filter: "blur(12px)",
//                 scale: 1.05,
//                 ease: "none",
//                 scrollTrigger: {
//                     trigger: ".hero",
//                     start: "top top",
//                     end: "bottom top",
//                     scrub: true
//                 }

//             });

//             // 4. Scroll Effect (Text Fade Out on Leave)
//             // User asked for "fade out transition" - maybe they mean when scrolling away?
//             // 4. Scroll Effect (Text Fade Out REMOVED as per user request)

//         });

//         return () => ctx.revert();
//     }, []);

//     return (
//         <header className="hero">
//             <h1 className="hero-text">MARCO</h1>
//             <img src="/transparentcopy.png" alt="Macro Portrait" className="hero-img" />
//         </header>


//     );

// };

// export default Hero;



// 
import React, { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere } from "@react-three/drei";
import macroImage from "../assets/macro.png";
import { pointsInner, pointsOuter } from "../utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Set initial state for centering
      gsap.set(imgRef.current, { xPercent: -50, yPercent: -50 });

      // 1. Entrance Animation
      const tl = gsap.timeline();

      // Text Zoom In (Scale 0 -> 1)
      tl.fromTo(
        textRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2, ease: "power3.out" }
      );

      // Image Smooth Entry (Fade Up)
      tl.fromTo(
        imgRef.current,
        { opacity: 0, y: 100 },
        { opacity: 1, y: 0, duration: 1.5, ease: "power3.out" },
        "-=1.5" // Overlap with text animation
      );

      // 2. Scroll Animation (Zoom Out Text) - REMOVED per user request
      /*
      gsap.to(textRef.current, {
        scale: 0.5, // Zoom out
        opacity: 0, // Fade out slightly
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top", // Animate over the height of the hero
          scrub: true,
        },
      });
      */

      // 3. Scroll Animation (Parallax/Smooth Image)
      gsap.to(imgRef.current, {
        y: 50, // Slight parallax movement
        scale: 1.1, // Slight zoom in for impact
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="hero-container"
    >
      {/* ===== THREE JS BACKGROUND ===== */}
      <Canvas
        camera={{ position: [10, -7.5, -5] }}
        style={{ position: "absolute", inset: 0 }}
      >
        <OrbitControls enableZoom={false} />
        <ambientLight intensity={0.3} />
        <pointLight position={[-30, 0, -30]} intensity={2} />
        <PointCircle />
      </Canvas>

      {/* ===== BIG BACKGROUND TEXT ===== */}
      <h1
        ref={textRef}
        className="hero-title"
      >
        MACRO
      </h1>

      {/* ===== MACRO IMAGE ===== */}
      <img
        ref={imgRef}
        src={macroImage}
        alt="Macro"
        className="hero-macro-img"
      />
    </div>
  );
};

/* ===== POINT CIRCLE ===== */
const PointCircle = () => {
  const ref = useRef();

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <group ref={ref}>
      {pointsInner.map((p) => (
        <Point key={p.idx} position={p.position} color={p.color} />
      ))}
      {pointsOuter.map((p) => (
        <Point key={p.idx} position={p.position} color={p.color} />
      ))}
    </group>
  );
};

const Point = ({ position, color }) => {
  return (
    <Sphere position={position} args={[0.08, 10, 10]}>
      <meshStandardMaterial
        emissive={color}
        emissiveIntensity={0.6}
        color={color}
      />
    </Sphere>
  );
};

export default Hero;
