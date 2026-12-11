
import { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Dumbbell,
  Target,
  Flame,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import gymImage from "../assets/images/gym-about.jpg";
import "../styles/About.css";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-image-wrapper", {
        x: -80,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".about-content > *", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-content",
          start: "top 85%",
          once: true,
        },
      });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="about" ref={aboutRef}>
      <div className="about-container">

        {/* Left Side - Gym Image */}
        <div className="about-image-wrapper">
          <div className="about-image-border" />

          <img
            src={gymImage}
            alt="Gym training area"
            className="about-image"
            loading="lazy"
          />

          <div className="about-image-label">
            <span>SPACE SEVEN</span>
            <p>BUILT FOR STRENGTH</p>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="about-content">

          <span className="about-subtitle">
            — WHO WE ARE
          </span>

          <h2 className="about-heading">
            MORE THAN A GYM.
            <span>A WAY OF LIFE.</span>
          </h2>

          <p className="about-description">
            At Space Seven Fitness, we believe fitness
            is more than building muscles. It's about
            building discipline, confidence and a
            stronger version of yourself.
          </p>

          <p className="about-description">
            Whether you're beginning your fitness
            journey or pushing beyond your limits,
            every workout is an opportunity to
            become better than yesterday.
          </p>

          <div className="about-features">

            <div className="about-feature">
              <Dumbbell size={30} />
              <div>
                <h3>Build Strength</h3>
                <p>Become stronger every day.</p>
              </div>
            </div>

            <div className="about-feature">
              <Target size={30} />
              <div>
                <h3>Stay Disciplined</h3>
                <p>Consistency creates results.</p>
              </div>
            </div>

            <div className="about-feature">
              <Flame size={30} />
              <div>
                <h3>Push Your Limits</h3>
                <p>Never settle for average.</p>
              </div>
            </div>

          </div>

          <a href="#services" className="about-button">
            Explore Our Facilities
            <ArrowUpRight size={22} />
          </a>

        </div>
      </div>
    </section>
  );
}

export default About;

