
import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about section" id="about">

      <div className="section-heading">
        <span>GET TO KNOW ME</span>
        <h2>About <span>Me.</span></h2>
      </div>

      <div className="about-content">

        <div className="about-text">
          <h3>
            Turning ideas into
            <span> intelligent solutions.</span>
          </h3>

          <p>
            I'm Vaishnavi Singla, a Computer Science and
            Engineering student at Thapar Institute of
            Engineering and Technology.
          </p>

          <p>
            I enjoy building full-stack applications and
            exploring Artificial Intelligence and Machine
            Learning to solve real-world problems.
          </p>

          <p>
            From developing scalable software solutions
            to working on AI-driven research, I believe
            technology becomes meaningful when it creates
            a real impact.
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

        <div className="about-highlight">
          <span className="highlight-symbol">✦</span>
          <h3>Beyond Just Code.</h3>
          <p>
            Exploring the intersection of software
            engineering, intelligent systems and
            meaningful innovation.
          </p>

          <div className="highlight-tags">
            <span>Problem Solving</span>
            <span>Innovation</span>
            <span>Continuous Learning</span>
          </div>
        </div>

      </div>

    </section>
  );
}

export default About;
