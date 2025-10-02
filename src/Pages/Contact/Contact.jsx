import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <h1>Contact Us 📬</h1>
      <p className="intro">
        We'd love to hear from you! Whether you have a question, suggestion, or just want to say hello, drop us a message.
      </p>
      <div className="contact-wrapper">
        {/* Left side with illustration */}
        <div className="contact-image">
          <img src="/Images/kid.avif" alt="Kid illustration" />
        </div>
        {/* Right side with form */}
        <form className="contact-form">
          <input
            type="text"
            placeholder="👩 Your Name"
            aria-label="Your Name"
            required
          />
          <input
            type="email"
            placeholder="📧 Your Email"
            aria-label="Your Email"
            required
          />
          <textarea
            placeholder="💬 Write your message..."
            aria-label="Your Message"
            required
          ></textarea>
          <button type="submit">Send Message 🚀</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;