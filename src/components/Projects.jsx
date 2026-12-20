
import React from "react";
import "./Projects.css";

const projects = [
  {
    number: "01",
    category: "FULL-STACK DEVELOPMENT",
    title: "SmartPark",
    description:
      "A smart parking reservation platform that allows users to search, book and manage parking slots with features like QR-based entry, payments and EV charging support.",
    tech: ["React", "FastAPI", "PostgreSQL", "JWT"],
    github: "https://github.com/vaishnavisingla222/SmartParkingSystem"
  },
  {
    number: "02",
    category: "UI/UX & WEB DEVELOPMENT",
    title: "BharatSafar",
    description:
      "A travel planning platform designed to help users explore destinations, plan trips, manage budgets and discover cultural festivals across India.",
    tech: ["React", "JavaScript", "CSS", "Leaflet"],
    github: "https://github.com/vaishnavisingla222/BharatSafar",
    live: "https://bharat-safar-222.vercel.app/"
  },
  {
    number: "03",
    category: "MACHINE LEARNING",
    title: "Loan Approval Prediction",
    description:
      "A machine learning application that predicts loan approval outcomes using applicant information and a trained classification model.",
    tech: ["Python", "Scikit-learn", "Pandas", "Streamlit"],
    github: "https://github.com/vaishnavisingla222/loan_approval_ml"
  },
  {
    number: "04",
    category: "JAVA APPLICATION DEVELOPMENT",
    title: "LifeLink",
    description:
      "A blood donor management application connecting blood seekers and donors through donor availability, blood requests and request management.",
    tech: ["Java", "JavaFX", "MySQL", "JDBC"],
    github: "https://github.com/vaishnavisingla222"
  }
];

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="section-heading">
        <span>MY RECENT WORK</span>
        <h2>Featured <span>Projects.</span></h2>
        <p>
          A selection of applications and intelligent solutions
          I've worked on.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-category">{project.category}</span>
            </div>

            <h3>{project.title}</h3>
            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tech">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="project-links">
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>

              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer">
                  Live Demo ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
