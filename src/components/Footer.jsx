
import {
  MapPin,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

import "../styles/Footer.css";

const instagramUrl =
  "https://www.instagram.com/spacesevenfitnness/?hl=en";

const googleMapsUrl =
  "https://maps.app.goo.gl/CCPw9wKB19BoFcJ78";

const facebookUrl = "";
const twitterUrl = "";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Facilities", href: "#services" },
  { name: "Packages", href: "#membership" },
  { name: "FAQ", href: "#faq" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact Us", href: "#contact" },
];

const facilities = [
  "Strength Training",
  "HYROX Training",
  "Mega CrossFit Zone",
  "In-House Diet Café",
  "Steam Bath",
  "Fitness Competitions",
];

// Social Media Component
function SocialLink({ href, label, children }) {
  if (!href) {
    return (
      <span
        className="footer-social-icon social-disabled"
        title={`${label} profile not available yet`}
        aria-label={`${label} unavailable`}
      >
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="footer-social-icon"
      aria-label={label}
    >
      {children}
    </a>
  );
}

function Footer() {
  return (
    <footer id="footer" className="footer">

      <div className="footer-container">

        <div className="footer-main">

          {/* Brand Section */}
          <div className="footer-brand">

            <a href="#home" className="footer-logo">
              SPACE SEVEN
              <span>FITNESS</span>
            </a>

            <p className="footer-description">
              More than a gym. A lifestyle built on
              strength, discipline and dedication.
              Become the strongest version of yourself
              at Space Seven Fitness.
            </p>

            {/* Social Media Icons */}
            <div className="footer-socials">

              <SocialLink
                href={instagramUrl}
                label="Instagram"
              >
                <FaInstagram size={22} />
              </SocialLink>

              <SocialLink
                href={twitterUrl}
                label="X"
              >
                <FaXTwitter size={22} />
              </SocialLink>

              <SocialLink
                href={facebookUrl}
                label="Facebook"
              >
                <FaFacebookF size={22} />
              </SocialLink>

            </div>

          </div>

          {/* Quick Links */}
          <div className="footer-links">

            <h3>QUICK LINKS</h3>

            <ul>
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

          </div>

          {/* Facilities */}
          <div className="footer-links">

            <h3>OUR FACILITIES</h3>

            <ul>
              {facilities.map((facility) => (
                <li key={facility}>
                  <a href="#services">
                    {facility}
                  </a>
                </li>
              ))}
            </ul>

          </div>

          {/* Visit Us */}
          <div className="footer-contact">

            <h3>VISIT US</h3>

            <div className="footer-address">

              <MapPin size={24} />

              <div>
                <p>Space Seven Fitness</p>

                <span>
                  Satara, Maharashtra, India
                </span>
              </div>

            </div>

            <p className="footer-location-text">
              6,000 sq. ft. of dedicated fitness
              and training space.
            </p>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-directions"
            >
              Get Directions
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="footer-enquiry"
            >
              Membership Enquiry
              <ArrowUpRight size={18} />
            </a>

          </div>

        </div>

        {/* Brand Statement */}
        <div className="footer-statement">

          <span>TRAIN.</span>
          <span>FUEL.</span>
          <span>COMPETE.</span>
          <span>RECOVER.</span>

        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Space Seven Fitness.
            All rights reserved.
          </p>

          <a
            href="#home"
            className="footer-back-to-top"
            aria-label="Back to top"
          >
            BACK TO TOP
            <ArrowUp size={18} />
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
