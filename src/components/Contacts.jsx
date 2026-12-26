import React, { useState } from "react";
import { Mail, ArrowUpRight } from "lucide-react";
import "./Contacts.css";

function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Contact from ${formData.name}`,
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
    );

    window.location.href = `mailto:YOUR_EMAIL@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contacts section" id="contact">
      <div className="section-heading">
        <span>LET'S CONNECT</span>

        <h2>
          Have an Idea? <span>Let's Talk.</span>
        </h2>

        <p>
          Have a project, opportunity or just want to connect? I'd love to hear
          from you.
        </p>
      </div>

      <div className="contacts-container">
        {/* LEFT SIDE */}
        <div className="contacts-info">
          <h3>Let's create something meaningful.</h3>

          <p>
            I'm always open to discussing software development, AI/ML
            opportunities, research collaborations and interesting ideas.
          </p>

          <a href="mailto:vsingla_be24@thapar.edu" className="contact-detail">
            <Mail size={20} />

            <span>vsingla_be24@thapar.edu</span>

            <ArrowUpRight size={17} />
          </a>

          <a
            href="https://github.com/vaishnavisingla222"
            target="_blank"
            rel="noreferrer"
            className="contact-detail"
          >
            <svg
              className="social-logo"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-label="GitHub"
            >
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.77 2.1 3.2 1.5.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.65 10.65 0 0 1 5.57 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>

            <span>vaishnavisingla222</span>

            <ArrowUpRight size={17} />
          </a>

          <a
            href="https://www.linkedin.com/in/vaishnavi-singla-8193442a9/"
            target="_blank"
            rel="noreferrer"
            className="contact-detail"
          >
            <svg
              className="social-logo"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-label="LinkedIn"
            >
              <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.95V9.06h2.98v9.39ZM6.44 7.78a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46Zm12.01 10.67h-2.97v-4.57c0-1.09-.02-2.49-1.52-2.49-1.52 0-1.75 1.19-1.75 2.41v4.65H9.24V9.06h2.85v1.28h.04c.4-.74 1.37-1.52 2.82-1.52 3.01 0 3.56 1.98 3.56 4.55v5.08Z" />
            </svg>

            <span>vaishnavi-singla-8193442a9</span>

            <ArrowUpRight size={17} />
          </a>
        </div>

        {/* RIGHT SIDE */}
        <form className="contacts-form" onSubmit={handleSubmit}>
          <label>Your Name</label>

          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Your Email</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Your Message</label>

          <textarea
            name="message"
            placeholder="Tell me about your idea..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Send Message
            <ArrowUpRight size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contacts;
