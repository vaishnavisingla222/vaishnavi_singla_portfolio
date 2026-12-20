
import React, { useState } from "react";
import { Mail, ArrowUpRight } from "lucide-react";
import "./Contacts.css";

function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Contact from ${formData.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href =
      `mailto:YOUR_EMAIL@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contacts section" id="contact">

      <div className="section-heading">
        <span>LET'S CONNECT</span>

        <h2>
          Have an Idea? <span>Let's Talk.</span>
        </h2>

        <p>
          Have a project, opportunity or just want to connect?
          I'd love to hear from you.
        </p>
      </div>

      <div className="contacts-container">

        {/* LEFT SIDE */}
        <div className="contacts-info">

          <h3>Let's create something meaningful.</h3>

          <p>
            I'm always open to discussing software development,
            AI/ML opportunities, research collaborations and
            interesting ideas.
          </p>

          <a
            href="mailto:vsingla_be24@thapar.edu"
            className="contact-detail"
          >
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
            <span className="contact-icon-text">GH</span>

            <span>GitHub</span>

            <ArrowUpRight size={17} />
          </a>

          <a
            href="https://www.linkedin.com/in/vaishnavi-singla-8193442a9/"
            target="_blank"
            rel="noreferrer"
            className="contact-detail"
          >
            <span className="contact-icon-text">in</span>

            <span>LinkedIn</span>

            <ArrowUpRight size={17} />
          </a>

        </div>

        {/* RIGHT SIDE */}
        <form
          className="contacts-form"
          onSubmit={handleSubmit}
        >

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
