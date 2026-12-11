
import { useEffect, useRef } from "react";
import {
  Dumbbell,
  BadgeCheck,
  Utensils,
  Trophy,
  Waves,
  Flame,
  ArrowUpRight,
  Timer,
  Activity
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import gymInterior from "../assets/images/gym-interior.jpg";
import gymTrainer from "../assets/images/gym-trainer.jpg";
import dietCafe from "../assets/images/diet-cafe.jpg";
import competition from "../assets/images/gym-competition.jpg";
import steamRoom from "../assets/images/steam-room.jpg";
import seriousTraining from "../assets/images/serious-training.jpg";
import hyroxTraining from "../assets/images/hyrox-training.jpg";
import crossfitZone from "../assets/images/crossfit-zone.jpg";

import "../styles/Services.css";

gsap.registerPlugin(ScrollTrigger);

const facilities = [
  {
    id: 1,
    number: "01",
    title: "Satara's Biggest Gym",
    highlight: "6,000 SQ. FT.",
    description:
      "An expansive training space built for strength, performance and serious fitness.",
    image: gymInterior,
    icon: Dumbbell,
    className: "facility-large",
  },
  {
    id: 2,
    number: "02",
    title: "Certified Trainers",
    description:
      "Professional trainers providing proper workout guidance, technique and support.",
    image: gymTrainer,
    icon: BadgeCheck,
    className: "",
  },
  {
    id: 3,
    number: "03",
    title: "In-House Diet Café",
    description:
      "Complement your training with nutrition and convenient post-workout meals.",
    image: dietCafe,
    icon: Utensils,
    className: "",
  },
  {
    id: 4,
    number: "04",
    title: "Compete. Conquer. Repeat.",
    description:
      "Challenge yourself with in-house pull-up, push-up and weighted plank competitions.",
    image: competition,
    icon: Trophy,
    className: "facility-wide",
  },
  {
    id: 5,
    number: "05",
    title: "Steam & Recovery",
    description:
      "Relax after intense workouts in our dedicated steam bath room.",
    image: steamRoom,
    icon: Waves,
    className: "",
  },
  {
    id: 6,
    number: "06",
    title: "Serious Training",
    description:
      "A focused training environment where discipline, consistency and progress come first.",
    image: seriousTraining,
    icon: Flame,
    className: "",
  },
  {
  id: 7,
  number: "07",
  title: "HYROX Training",
  description:
    "Build endurance, functional strength and athletic performance through high-intensity fitness training.",
  image: hyroxTraining,
  icon: Timer,
  className: "",
},
{
  id: 8,
  number: "08",
  title: "Mega CrossFit Zone",
  description:
    "A dedicated functional training zone designed for explosive strength, conditioning and high-intensity workouts.",
  image: crossfitZone,
  icon: Activity,
  className: "",
},
];

function Services() {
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
      gsap.from(".services-header > *", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-header",
          start: "top 85%",
          once: true,
        },
      });

      gsap.utils.toArray(".facility-card").forEach((card) => {
        gsap.from(card, {
          y: 70,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      className="services"
      ref={sectionRef}
    >
      <div className="services-container">

        {/* Section Heading */}
        <div className="services-header">

          <span className="services-subtitle">
            — THE SPACE SEVEN EXPERIENCE
          </span>

          <h2 className="services-heading">
            NOT YOUR
            <span> AVERAGE GYM.</span>
          </h2>

          <p className="services-description">
            Train harder. Fuel smarter. Recover better.
            Experience fitness beyond the ordinary.
          </p>

        </div>

        {/* Facilities Grid */}
        <div className="facilities-grid">

          {facilities.map((facility) => {
            const Icon = facility.icon;

            return (
              <article
                key={facility.id}
                className={`facility-card ${facility.className}`}
              >
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="facility-image"
                  loading="lazy"
                />

                <div className="facility-overlay" />

                <div className="facility-top">

                  <div className="facility-icon">
                    <Icon size={25} />
                  </div>

                  <span className="facility-number">
                    {facility.number}
                  </span>

                </div>

                <div className="facility-content">

                  {facility.highlight && (
                    <span className="facility-highlight">
                      {facility.highlight}
                    </span>
                  )}

                  <h3>{facility.title}</h3>

                  <p>{facility.description}</p>

                </div>
              </article>
            );
          })}

        </div>

        {/* Call to Action */}
        <div className="services-cta">

          <div>
            <h3>READY TO LEVEL UP?</h3>

            <p>
              Your strongest version starts here.
            </p>
          </div>

          <a
            href="#membership"
            className="services-button"
          >
            Become a Member
            <ArrowUpRight size={22} />
          </a>

        </div>
      </div>
    </section>
  );
}

export default Services;
