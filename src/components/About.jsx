import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about section" id="about">
      <div className="section-heading">
        <span>GET TO KNOW ME</span>
        <h2>
          About <span>Me.</span>
        </h2>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>
            Turning ideas into
            <span> intelligent solutions.</span>
          </h3>

          <p>
            👋 Hello everyone, 💻 I began my journey in computer science in
            Class 9, when I was introduced to Java. What started as a subject
            soon turned into a strong interest, pushing me to explore
            programming and problem-solving more deeply. 
          </p>
          <p>
            📚 Currently, I am focused on strengthening my core fundamentals in Data Structures and Algorithms, while actively exploring Full Stack Web Development, Data Science, and technologies such as Artificial Intelligence, Machine Learning, and Deep Learning. 🚀 
          </p>
          <p>
            Driven by purpose, I aspire to make a meaningful contribution to India’s growth 🇮🇳 by solving real-world problems and creating technology that adds value to society. 
          </p>
          <p>
            🌍 A fun fact about me is that I've studied in 8 different schools across 5 different cities, which has made me highly adaptable and quick to connect with new people. I also have a keen interest in travelling and have explored different parts of India—from 🏔️ Uttarkashi in the north, 🏜️ Rajasthan in the west, 🏛️ Gwalior in central India, to 🌴 Kerala in the south. These experiences have given me a deep appreciation for the country's diverse cultures, people, traditions, and landscapes. 
          </p>
          <p>
            🤝 Let's connect and discuss about tech 💡, growth 📈, and travel across India 🇮🇳.
          </p>

          <div className="about-details">
            <div>
              <strong>Education</strong>
              <span>B.E. Computer Science</span>
            </div>

            <div>
              <strong>University</strong>
              <span>Thapar Institute of Engineering and Technology</span>
            </div>

            <div>
              <strong>Focus Areas</strong>
              <span>Full-Stack Development · AI/ML</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
