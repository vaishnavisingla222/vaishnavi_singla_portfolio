
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contacts from "./components/Contacts";
import DSA from "./components/DSA";
import "./App.css";

function App() {
  
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <DSA/>
        <Projects />
        <Experience />
        <Contacts />
      </main>

      <footer className="footer">
        <p>© 2026 Vaishnavi Singla. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
