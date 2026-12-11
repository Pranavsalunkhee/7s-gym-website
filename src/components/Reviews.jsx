
import { useState, useEffect, useRef } from "react";
import {
  Star,
  Quote,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "../styles/Reviews.css";

gsap.registerPlugin(ScrollTrigger);

const googleReviewsUrl =
   "https://share.google/wUXSoFXsbm4RtYFFa";

// Replace placeholders with genuine Google reviews.

const reviews = [
  {
    id: 1,
    name: "Nitin Genji",
    rating: 5,
    review:
      "Space Seven Fitness is an outstanding gym that truly excels in providing a top-notch fitness experience. The well-priced couple packages make it perfect for partners looking to get fit together.",
    placeholder: false,
  },
  {
    id: 2,
    name: "Shubham Pagare",
    rating: 5,
    review:
      "Space Seven Fitness is a fantastic gym! It has well-priced couple packages, making it great for partners. The gym is spacious and has a great atmosphere. Everything is clean, including the sanitized restrooms.",
    placeholder: false,
  },
  {
    id: 3,
    name: "Pratik Pisal",
    rating: 5,
    review:
      "Absolutely amazing gym! The place is spacious, well-maintained, and has such a great vibe. The moment you walk in, you feel motivated to push yourself harder and give your best during every workout.",
    placeholder: false,
  },
  {
    id: 4,
    name: "Pushkar Dalavi",
    rating: 5,
    review:
      "Space Seven Fitness is an excellent gym! They have many package options at great prices. The area is clean, and the restrooms are always sanitized. It’s easy to get there, and trainers are available to help. They are very knowledgeable and create a great atmosphere. Plus, the equipment is high quality! I love working out here!",
    placeholder: false,
  },
  {
    id: 5,
    name: "Pulakeshi Salunkhe (DosxNova)",
    rating: 5,
    review:
      "Exceptional quality of all the equipment and personnel training at the place. Came with a goal and got exactly what I needed at perfect pricing. Drop a visit to check out the place.",
    placeholder: false,
  },
  {
    id: 6,
    name: "Prithviraj Bhoite",
    rating: 5,
    review:
      "Been working out from the day one since the gym opened and must say the equipments are top notch and it is equipped with variety of machines and also includes steam and equipment for hyrox. I would suggest it to all rhe people irrespective of age. The staff and trainers are also poilte and help you with training if needed.",
    placeholder: false,
  },
  {
    id: 7,
    name: "Sumit Chavan",
    rating: 5   ,
    review:
      "I’ve visited quite a few gyms, and this is definitely one of the better ones. The 6,000 sq. ft. space is spacious, clean, and never feels overcrowded.",
    placeholder: false,
  },
  {
    id: 8,
    name: "Shravan Bodhe",
    rating: 5,
    review:
      "I am from Pune and I was not expecting place with having so many amenities.. Steam bath, diet cafe, hirox training.. and mainly place for parking.. too good.. value for money..",
    placeholder: false,
  },
];

function Reviews() {
    useEffect(() => {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const interval = setInterval(() => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  }, 4000);

  return () => clearInterval(interval);
}, []);

  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);

  const activeReview = reviews[activeIndex];

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const previousReview = () => {
    setActiveIndex(
      (prev) => (prev - 1 + reviews.length) % reviews.length
    );
    useEffect(() => {
  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return;
  }

  const interval = setInterval(() => {
    setActiveIndex(
      (prev) => (prev + 1) % reviews.length
    );
  }, 7000);

  return () => clearInterval(interval);
}, []);
  };

  // Scroll Animation
  useEffect(() => {
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(".reviews-header > *", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".reviews-header",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".reviews-carousel", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".reviews-carousel",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="reviews"
      className="reviews"
      ref={sectionRef}
    >
      <div className="reviews-container">

        {/* Section Header */}
        <div className="reviews-header">

          <span className="reviews-subtitle">
            — REAL PEOPLE. REAL EXPERIENCES.
          </span>

          <h2 className="reviews-heading">
            STRONGER <span>TOGETHER.</span>
          </h2>

          <p className="reviews-description">
            More than a gym. A community driven by
            strength, discipline and progress.
          </p>

          <div className="reviews-google">
            <span className="google-letter">G</span>
            <span>Google Reviews</span>
          </div>

        </div>

        {/* Reviews Carousel */}
        <div className="reviews-carousel">

          <div
            className="reviews-card-container"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">

              <motion.article
                key={activeReview.id}
                className="review-card"
                initial={{ opacity: 0, x: 35 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -35 }}
                transition={{ duration: 0.3 }}
              >

                <Quote className="review-quote" size={65} />

                {activeReview.placeholder && (
                  <span className="review-placeholder">
                    SAMPLE REVIEW
                  </span>
                )}

                {/* Star Rating */}
                <div
                  className="review-stars"
                  aria-label={`${activeReview.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      key={index}
                      size={22}
                      className={
                        index < activeReview.rating
                          ? "review-star-filled"
                          : "review-star-empty"
                      }
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="review-text">
                  “{activeReview.review}”
                </p>

                <div className="review-divider" />

                {/* Customer Information */}
                <div className="review-author">

                  <div className="review-avatar">
                   {activeReview.name
  .split(" ")
  .slice(0, 2)
  .map((word) => word.charAt(0))
  .join("")
  .toUpperCase()}
                  </div>

                  <div>
                    <h3>{activeReview.name}</h3>
                    <p>
                      {activeReview.placeholder
                        ? "Review placeholder"
                        : "Google Reviewer"}
                    </p>
                  </div>

                </div>

              </motion.article>

            </AnimatePresence>
          </div>

          {/* Carousel Controls */}
          <div className="reviews-controls">

            <button
              type="button"
              className="review-arrow"
              onClick={previousReview}
              aria-label="Previous review"
            >
              <ArrowLeft size={24} />
            </button>

            <div className="review-dots">

              {reviews.map((review, index) => (
                <button
                  key={review.id}
                  type="button"
                  className={`review-dot ${
                    activeIndex === index
                      ? "review-dot-active"
                      : ""
                  }`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show review ${index + 1}`}
                  aria-pressed={activeIndex === index}
                />
              ))}

            </div>

            <button
              type="button"
              className="review-arrow"
              onClick={nextReview}
              aria-label="Next review"
            >
              <ArrowRight size={24} />
            </button>

          </div>

        </div>

        {/* Google Reviews Link */}
        <div className="reviews-bottom">

          <p>Be part of the Space Seven community.</p>

          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="reviews-button"
          >
            View Google Reviews
            <ArrowUpRight size={20} />
          </a>

        </div>

      </div>
    </section>
  );
}

export default Reviews;
