
import React from "react";
import "./Experience.css";

function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="section-heading">
        <span>MY JOURNEY</span>
        <h2>Experience & <span>Research.</span></h2>
        <p>
          Exploring the intersection of Artificial Intelligence,
          research and real-world problem solving.
        </p>
      </div>

      <div className="experience-container">

        <div className="experience-card">
          <div className="experience-marker">
            <span></span>
          </div>

          
        <div className="experience-card">
          <div className="experience-marker">
            <span></span>
          </div>

          <div className="experience-content">
            <div className="experience-top">
              <span className="experience-type">RESEARCH PUBLICATION</span>
              <span className="experience-date">2026</span>
            </div>

            <h3>AI-Enabled Multimodal Pregnancy Risk Assessment Through Clinical and Ultrasound Data Fusion</h3>

            <h4>Research Paper · Paper ID 1118</h4>

            <p>
              Contributed to research integrating clinical
              machine learning and ultrasound image analysis
              for pregnancy risk assessment. The work was
              accepted for an oral presentation at a 2026 conference.
            </p>

            <div className="experience-tags">
              <span>ResNet-18</span>
              <span>Gradient Boosting</span>
              <span>Multimodal AI</span>
              <span>Medical AI</span>
            </div>
          </div>
        </div>
        <div className="experience-content">
            <div className="experience-top">
              <span className="experience-type">INTERNSHIP</span>
              <span className="experience-date">2026</span>
            </div>

            <h3>ELC Summer Internship</h3>
            <h4>Thapar Institute of Engineering and Technology</h4>

            <p>
              Worked on an AI-driven research project focused on
              multimodal pregnancy risk assessment by exploring
              clinical data and ultrasound image analysis.
            </p>

            <div className="experience-tags">
              <span>Artificial Intelligence</span>
              <span>Machine Learning</span>
              <span>Deep Learning</span>
              <span>Medical Imaging</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;
