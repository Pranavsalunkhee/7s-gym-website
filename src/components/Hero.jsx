
import { useEffect, useRef } from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import gsap from "gsap";

import heroImage from "../assets/images/ShreeRam.jpg";
import hanumanCutout from "../assets/images/hanuman-cutout.png";

import "../styles/Hero.css";

function Hero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const characterRef = useRef(null);
  const contentRef = useRef(null);

  // Entrance Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .fromTo(
          titleRef.current,
          { y: 100, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.5 }
        )
        .fromTo(
          characterRef.current,
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 1.2 },
          "-=1.2"
        )
        .fromTo(
          contentRef.current.children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
          },
          "-=0.5"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Mouse Parallax Animation
  useEffect(() => {
    const hero = heroRef.current;

    if (
      !hero ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    const background = hero.querySelector(".hero-background");
    const titleContainer = hero.querySelector(".hero-title-container");

    if (!background || !titleContainer) return;

    let moveBackgroundX;
    let moveBackgroundY;
    let moveTitleX;

    const ctx = gsap.context(() => {
      gsap.set(background, { scale: 1.08 });

      moveBackgroundX = gsap.quickTo(background, "x", {
        duration: 1.2,
        ease: "power3.out",
      });

      moveBackgroundY = gsap.quickTo(background, "y", {
        duration: 1.2,
        ease: "power3.out",
      });

      moveTitleX = gsap.quickTo(titleContainer, "x", {
        duration: 1,
        ease: "power3.out",
      });
    }, hero);

    const handleMouseMove = (event) => {
      const rect = hero.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) / rect.width - 0.5;

      const y =
        (event.clientY - rect.top) / rect.height - 0.5;

      moveBackgroundX(x * 30);
      moveBackgroundY(y * 30);
      moveTitleX(x * -20);
    };

    const handleMouseLeave = () => {
      moveBackgroundX(0);
      moveBackgroundY(0);
      moveTitleX(0);
    };

    hero.addEventListener("mousemove", handleMouseMove);
    hero.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      hero.removeEventListener("mousemove", handleMouseMove);
      hero.removeEventListener("mouseleave", handleMouseLeave);

      ctx.revert();
    };
  }, []);

  return (
    <section id="home" ref={heroRef} className="hero">

      {/* Background */}
      <img
        src={heroImage}
        alt=""
        className="hero-background"
        fetchPriority="high"
      />

      {/* Background Overlay */}
      <div className="hero-overlay" />

      {/* Golden Particles */}
      <div className="hero-particles" aria-hidden="true">
        {Array.from({ length: 15 }, (_, index) => (
          <span
            key={index}
            className="hero-particle"
          />
        ))}
      </div>

      {/* Gym Name */}
      <div className="hero-title-container">
        <h1 ref={titleRef} className="hero-title">
          SPACE SEVEN FITNESS
        </h1>
      </div>

      {/* Hanuman Ji */}
      <div className="hero-character-container">
        <img
          ref={characterRef}
          src={hanumanCutout}
          alt="Hanuman Ji in meditation"
          className="hero-character"

        />
        
      </div>

      {/* Cinematic Gradient */}
      <div className="hero-gradient" />

      {/* Hero Content */}
      <div ref={contentRef} className="hero-content">

        <p className="hero-tagline">
           SATARA'S BIGGEST GYM • 6000 SQ. FT.
        </p>

        <h2 className="hero-heading">
          Unleash Your Inner Strength
        </h2>

        <p className="hero-description">
          Build your body. Strengthen your mind.
          Become the strongest version of yourself.
        </p>

        {/* Action Buttons */}
        <div className="hero-buttons">
          <a
            href="#membership"
            className="hero-btn-primary"
          >
            Join Now
            <ArrowUpRight size={22} />
          </a>

          <a
            href="#about"
            className="hero-btn-secondary"
          >
            Explore Gym
          </a>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          className="hero-scroll-indicator"
          aria-label="Scroll to about section"
        >
          <ArrowDown size={25} />
        </a>

      </div>
    </section>
  );
}

export default Hero;
