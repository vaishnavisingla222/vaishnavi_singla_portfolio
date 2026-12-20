import React from "react";
import { ArrowUpRight } from "lucide-react";
import profilePhoto from "../assets/ProfilePhoto.jpeg";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="availability">
          <span className="status-dot"></span>
          OPEN TO OPPORTUNITIES
        </div>

        <p className="hero-greeting">Hello, I'm Vaishnavi 👋</p>

        <h1>
          Building Digital
          <br />
          Experiences with
          <br />
          <span>Intelligence.</span>
        </h1>

        <p className="hero-description">
          Full-Stack Developer with AI Integration. I build scalable
          applications and intelligent solutions by combining software
          engineering with Artificial Intelligence and Machine Learning.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            Explore My Work <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="secondary-button">
            Let's Connect
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/vaishnavisingla222"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/vaishnavi-singla-8193442a9/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a 
          href="https://drive.google.com/file/d/1De592ns-aTxaCo5W-HlVTqjymas6upnX/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            Resume ↗
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="yellow-circle"></div>

        <img
          src={profilePhoto}
          alt="Vaishnavi Singla"
          className="profile-image"
        />
      </div>
    </section>
  );
}

export default Hero;
