
import { useState } from "react";
import {
  MessageCircle,
  ArrowUpRight,
  CheckCircle,
} from "lucide-react";

import "../styles/Contact.css";

// Add the actual gym WhatsApp number.
// Include country code without + or spaces.
const whatsappNumber = "9270444635";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!whatsappNumber) {
      alert("WhatsApp number is not configured yet.");
      return;
    }

    const message = `Hello Space Seven Fitness!

I would like to enquire about your gym.

Name: ${formData.name.trim()}
Contact Number: ${formData.phone.trim()}
Message: ${formData.message.trim()}

Thank you!`;

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-container">

        {/* Left Content */}
        <div className="contact-content">

          <span className="contact-subtitle">
            — YOUR JOURNEY STARTS HERE
          </span>

          <h2 className="contact-heading">
            READY TO
            <span>LEVEL UP?</span>
          </h2>

          <p className="contact-description">
            Take the first step towards a stronger
            version of yourself. Connect with our
            team and begin your fitness journey
            at Space Seven Fitness.
          </p>

          <div className="contact-features">

            <div>
              <CheckCircle size={20} />
              <span>Membership Enquiries</span>
            </div>

            <div>
              <CheckCircle size={20} />
              <span>Package Information</span>
            </div>

            <div>
              <CheckCircle size={20} />
              <span>Facility Information</span>
            </div>

          </div>

        </div>

        {/* Contact Form */}
        <div className="contact-form-card">

          <h3>GET IN TOUCH</h3>

          <p>
            Fill in your details to connect with
            us directly on WhatsApp.
          </p>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <div className="contact-form-group">

              <label htmlFor="name">
                Full Name
              </label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                maxLength={80}
                required
              />

            </div>

            <div className="contact-form-group">

              <label htmlFor="phone">
                Contact Number
              </label>

              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="Enter your mobile number"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
                inputMode="tel"
                pattern="[0-9]{10}"
                maxLength={10}
                title="Enter a valid 10-digit mobile number"
                required
              />

            </div>

            <div className="contact-form-group">

              <label htmlFor="message">
                Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="I'm interested in gym membership..."
                value={formData.message}
                onChange={handleChange}
                maxLength={1000}
                required
              />

            </div>

            <button
              type="submit"
              className="contact-submit"
            >
              <MessageCircle size={22} />

              <span>Send on WhatsApp</span>

              <ArrowUpRight size={20} />
            </button>

            <p className="contact-note">
              You will be redirected to WhatsApp
              to send your enquiry.
            </p>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;
