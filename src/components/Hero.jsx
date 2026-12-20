import React from "react";
import { ArrowUpRight } from "lucide-react";
import profilePhoto from "../assets/ProfilePhoto.jpeg";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <p className="hero-greeting">Hello, I'm Vaishnavi Singla 👋</p>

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
            Explore My Work 
          </a>

          <a href="#contact" className="secondary-button">
            Let's Talk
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
