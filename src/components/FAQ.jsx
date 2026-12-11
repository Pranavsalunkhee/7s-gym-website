
import { useState, useEffect, useRef } from "react";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "../styles/FAQ.css";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: "What makes Space Seven Fitness different?",
    answer:
      "Space Seven Fitness offers a 6,000 sq. ft. training area, certified professional trainers, HYROX training, a Mega CrossFit Zone, an in-house diet café, fitness competitions and a steam bath room.",
  },
  {
    question: "Is the gym suitable for beginners?",
    answer:
      "Absolutely! Our certified professional trainers provide proper guidance to help beginners learn workout techniques, build confidence and progress towards their fitness goals.",
  },
  {
    question: "Do you offer HYROX and CrossFit training?",
    answer:
      "Yes! We offer HYROX training and a dedicated Mega CrossFit Zone for functional strength, endurance and athletic conditioning.",
  },
  {
    question: "Does the gym have a diet café?",
    answer:
      "Yes, Space Seven Fitness has an in-house diet café where members can explore nutrition options to complement their fitness journey.",
  },
  {
    question: "Do you organise fitness competitions?",
    answer:
      "Yes! We organise in-house fitness competitions such as pull-ups, push-ups and weighted planks to encourage members to challenge themselves and build a strong fitness community.",
  },
  {
    question: "Is a steam bath facility available?",
    answer:
      "Yes, we have a dedicated steam bath room where members can relax after intense training sessions.",
  },
  {
    question: "Are the trainers professionally certified?",
    answer:
      "Yes. Our professional certified gym trainers provide proper workout guidance, technique support and help members work towards their fitness goals.",
  },
  {
    question: "How can I enquire about membership packages?",
    answer:
      "You can contact our team or visit Space Seven Fitness to learn more about available membership packages, pricing and facility access.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);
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
      gsap.from(".faq-left", {
        x: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".faq-item", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".faq-right",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleFAQ = (index) => {
    setActiveIndex((previous) =>
      previous === index ? null : index
    );
  };

  return (
    <section
      id="faq"
      className="faq"
      ref={sectionRef}
    >
      <div className="faq-container">

        {/* Left Section */}
        <div className="faq-left">

          <span className="faq-subtitle">
            — GOT QUESTIONS?
          </span>

          <h2 className="faq-heading">
            EVERYTHING YOU
            <span>NEED TO KNOW.</span>
          </h2>

          <p className="faq-description">
            Your fitness journey starts with the
            right information. Find answers to
            frequently asked questions about
            Space Seven Fitness.
          </p>

          <div className="faq-contact-card">

            <h3>Still have questions?</h3>

            <p>
              Our team is always ready to help
              you get started.
            </p>

            <a href="#contact" className="faq-contact-button">
              Contact Us
              <ArrowUpRight size={20} />
            </a>

          </div>

        </div>

        {/* FAQ Accordion */}
        <div className="faq-right">

          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
              <article
                key={index}
                className={`faq-item ${
                  isActive ? "faq-active" : ""
                }`}
              >

                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isActive}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                >

                  <span className="faq-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="faq-question-text">
                    {faq.question}
                  </span>

                  <span className="faq-icon">
                    {isActive ? (
                      <Minus size={20} />
                    ) : (
                      <Plus size={20} />
                    )}
                  </span>

                </button>

                <div
                  id={`faq-answer-${index}`}
                  aria-labelledby={`faq-question-${index}`}
                >
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        className="faq-answer-wrapper"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.3,
                          ease: "easeInOut",
                        }}
                      >
                        <p className="faq-answer">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default FAQ;
