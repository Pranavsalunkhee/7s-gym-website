
import { useEffect, useRef } from "react";
import {
  MapPin,
  Navigation,
  ArrowUpRight,
  Dumbbell,
  Maximize,
  Car,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "../styles/Location.css";

gsap.registerPlugin(ScrollTrigger);

const googleMapsUrl =
  "https://maps.app.goo.gl/CCPw9wKB19BoFcJ78";

const embedUrl =
  "https://maps.google.com/maps?q=Space%20Seven%20Fitness%20Satara&t=&z=16&ie=UTF8&iwloc=&output=embed";

function Location() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(".location-header > *", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".location-header",
          start: "top 90%",
          once: true,
        },
      });

      gsap.from(".location-grid", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".location-grid",
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="location"
      className="location"
      ref={sectionRef}
    >
      <div className="location-container">

        {/* Header */}
        <div className="location-header">
          <span className="location-subtitle">
            — YOUR NEXT DESTINATION
          </span>

          <h2 className="location-heading">
            FIND YOUR <span>STRENGTH.</span>
          </h2>

          <p className="location-description">
            Your fitness journey begins here.
            Visit Space Seven Fitness in Satara.
          </p>
        </div>

        <div className="location-grid">

          {/* Gym Information */}
          <div className="location-info">

            <div className="location-pin">
              <MapPin size={35} />
            </div>

            <span className="location-label">
              VISIT OUR GYM
            </span>

            <h3>SPACE SEVEN FITNESS</h3>

            <p className="location-address">
              Satara, Maharashtra, India
            </p>

            <div className="location-divider" />

            <div className="location-feature">
              <Maximize size={22} />
              <span>6,000 sq. ft. Training Area</span>
            </div>

            <div className="location-feature">
              <Dumbbell size={22} />
              <span>Premium Fitness Facilities</span>
            </div>

            <div className="location-feature">
              <Car size={22} />
              <span>Parking Facility</span>
            </div>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="location-button"
            >
              <Navigation size={20} />
              Get Directions
              <ArrowUpRight size={20} />
            </a>

          </div>

          {/* Google Maps */}
          <div className="location-map">

            <iframe
              src={embedUrl}
              title="Space Seven Fitness Google Maps"
              width="100%"
              height="100%"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

          </div>

        </div>
      </div>
    </section>
  );
}

export default Location;
