
import React from "react";
import "./Skills.css";

const skillGroups = [
  {
    title: "Programming Languages",
    number: "01",
    skills: ["C", "C++", "Java", "Python", "JavaScript"]
  },
  {
    title: "Web Development",
    number: "02",
    skills: ["HTML", "CSS", "React.js", "Node.js", "REST APIs"]
  },
  {
    title: "AI & Machine Learning",
    number: "03",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "NLTK"
    ]
  },
  {
    title: "Databases",
    number: "04",
    skills: ["MySQL", "PostgreSQL", "Oracle SQL", "PL/SQL"]
  },
  {
    title: "Tools & Technologies",
    number: "05",
    skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook"]
  },
  {
    title: "Libraries & Data Analysis",
    number: "06",
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn"]
  }
];

function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="section-heading">
        <span>WHAT I WORK WITH</span>
        <h2>My <span>Skills.</span></h2>
        <p>
          Technologies and tools I use to build applications
          and develop intelligent solutions.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.number}>
            <div className="skill-card-top">
              <span className="skill-number">{group.number}</span>
              <span className="skill-symbol">✦</span>
            </div>

            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
