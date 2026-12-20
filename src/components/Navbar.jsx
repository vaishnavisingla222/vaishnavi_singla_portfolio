import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["DSA", "#dsa"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;

      let currentSection = "home";

      links.forEach(([name, link]) => {
        const section = document.querySelector(link);

        if (section && scrollPosition >= section.offsetTop) {
          currentSection = link.substring(1);
        }
      });

      // Highlight Contact when the bottom of the page is reached
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
      ) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        VS<span>.</span>
      </a>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {links.map(([name, link]) => (
          <a
            key={name}
            href={link}
            className={activeSection === link.substring(1) ? "active" : ""}
            onClick={() => {
              setActiveSection(link.substring(1));
              setMenuOpen(false);
            }}
          >
            {name}
          </a>
        ))}
      </div>

      <a
        href="https://drive.google.com/file/d/1De592ns-aTxaCo5W-HlVTqjymas6upnX/view?usp=sharing"
        className="nav-button"
      >
        Resume ↗
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </nav>
  );
}

export default Navbar;
