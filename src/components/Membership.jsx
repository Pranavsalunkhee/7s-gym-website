
import { useEffect, useRef } from "react";
import {
  Check,
  ArrowUpRight,
  Dumbbell,
  Flame,
  Crown,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "../styles/Membership.css";

gsap.registerPlugin(ScrollTrigger);

const packages = [
  {
    id: 1,
    name: "Starter",
    duration: "1 Month",
    tagline: "Start your fitness journey.",
    icon: Dumbbell,
    featured: false,
    features: [
      "Gym Access",
      "Professional Training Guidance",
      "Strength Training",
      "Fitness Community",
    ],
  },
  {
    id: 2,
    name: "Performance",
    duration: "6 Months",
    tagline: "Build strength. Build consistency.",
    icon: Flame,
    featured: true,
    features: [
      "Gym Access",
      "Professional Training Guidance",
      "Strength Training",
      "Fitness Community",
    ],
  },
  {
    id: 3,
    name: "Elite",
    duration: "12 Months",
    tagline: "Commit to your strongest self.",
    icon: Crown,
    featured: false,
    features: [
      "Gym Access",
      "Professional Training Guidance",
      "Strength Training",
      "Fitness Community",
    ],
  },
];

function Membership() {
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
      gsap.from(".membership-header > *", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".membership-header",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".membership-card", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".membership-grid",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="membership"
      className="membership"
      ref={sectionRef}
    >
      <div className="membership-container">

        {/* Background Typography */}
        <div
          className="membership-background-text"
          aria-hidden="true"
        >
          COMMIT
        </div>

        {/* Section Header */}
        <div className="membership-header">

          <span className="membership-subtitle">
            — INVEST IN YOURSELF
          </span>

          <h2 className="membership-heading">
            YOUR GOALS. YOUR <span>PLAN.</span>
          </h2>

          <p className="membership-description">
            Greatness starts with a decision.
            Choose your commitment and begin your
            journey at Space Seven Fitness.
          </p>

        </div>

        {/* Membership Packages */}
        <div className="membership-grid">

          {packages.map((plan) => {
            const Icon = plan.icon;

            return (
              <article
                key={plan.id}
                className={`membership-card ${
                  plan.featured
                    ? "membership-featured"
                    : ""
                }`}
              >

                {plan.featured && (
                  <div className="membership-ribbon">
                    PERFORMANCE PLAN
                  </div>
                )}

                <div className="membership-icon">
                  <Icon size={32} />
                </div>

                <span className="membership-plan-name">
                  {plan.name}
                </span>

                <h3 className="membership-duration">
                  {plan.duration}
                </h3>

                <p className="membership-tagline">
                  {plan.tagline}
                </p>

                <div className="membership-divider" />

                <div className="membership-price">
                  Contact for pricing
                </div>

                <ul className="membership-features">

                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={18} />
                      <span>{feature}</span>
                    </li>
                  ))}

                </ul>

                <a
                  href="#contact"
                  className="membership-button"
                >
                  Enquire Now
                  <ArrowUpRight size={20} />
                </a>

              </article>
            );
          })}

        </div>

        {/* Bottom Information */}
        <div className="membership-bottom">

          <p>
            Ask our team about HYROX training,
            Mega CrossFit Zone, diet café and
            steam bath access.
          </p>

          <a href="#contact">
            Talk to our team
            <ArrowUpRight size={18} />
          </a>

        </div>

      </div>
    </section>
  );
}

export default Membership;
