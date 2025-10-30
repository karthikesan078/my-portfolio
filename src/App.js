import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <h1>Karthikesan</h1>
        <p>Software Developer | Future Cloud Engineer ☁️</p>
        <a href="#contact" className="btn">Contact Me</a>
      </header>

      {/* About Section */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I’m Karthikesan, a passionate Computer Science student and developer who loves 
          building creative applications using modern technologies like React, 
          Node.js, Cloud & Machine Learning.
        </p>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2>Projects</h2>
        <ul>
          <li>🎵 TuneFlix – Song recommendation web app</li>
          <li>🎬 Movie Recommendation System using ML</li>
          <li>🐦 Flappy Bird Game in Java</li>
        </ul>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Email: <a href="mailto:karthikesan078@gmail.com">karthikesan078@gmail.com</a></p>
        
      </section>

      <footer>
        <p>© {new Date().getFullYear()} Karthikesan. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
