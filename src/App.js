import './App.css';
import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaMapMarkerAlt,
  FaEnvelope,
  FaFilePdf
} from "react-icons/fa";

import { useState } from 'react';

import photoImg from "./assets/hobbies/photography.jpg";
import crochetImg from "./assets/hobbies/crochet.png";
import swimImg from "./assets/hobbies/swimming.png";
import cookImg from "./assets/hobbies/cooking.png";
import paintImg from "./assets/hobbies/painting.png";

function App() {

  /* ===== HOBBIES CAROUSEL STATE ===== */
  const [startIndex, setStartIndex] = useState(0);

  const hobbies = [
    { name: "Photography", img: photoImg, link: "https://www.instagram.com/yourusername" },
    { name: "Crochet", img: crochetImg },
    { name: "Swimming", img: swimImg },
    { name: "Cooking", img: cookImg },
    { name: "Painting", img: paintImg }
  ];

  const TOTAL = hobbies.length;
  const VISIBLE = 3;

  const handleNext = () => {
  setStartIndex((prev) =>
    Math.min(prev + 1, hobbies.length - 3)
  );
};

const handlePrev = () => {
  setStartIndex((prev) =>
    Math.max(prev - 1, 0)
  );
};


  return (
    <div className="App">

      {/* ===== NAVBAR ===== */}
      <nav className="navbar">
        <div className="nav-left">
          <span className="nav-name">ANUNITA</span>
        </div>

        <div className="nav-center">
          <a href="#home" className="nav-link">ME</a>
          {/* <a href="#projects" className="nav-link">PROJECTS</a> */}
          <a href="#about" className="nav-link">HOBBIES</a>
          <a href="#contact" className="nav-link">CONTACT</a>
        </div>

        
      </nav>

      {/* ===== HERO ===== */}
      <main className="hero-container">
        <div className="hero-bg-accent" />
        <div className="hero-side-label">PORTFOLIO</div>

        <div className="hero-left">
          <span className="hero-tag">HELLO, I’M</span>
          <h1 className="hero-name-main">ANUNITA</h1>
          <div className="hero-divider" />
          <h2 className="hero-role">Software Engineer</h2>

          <p className="hero-description">
            I’m a software engineer who loves building meaningful digital solutions,
            with aspirations to grow into a future business leader. Beyond work,
            I wander into new experiences, ask <em>why</em> a little too often,
            and quietly document whatever catches my eye.
          </p>
        </div>

        <div className="hero-right">
          <div className="image-wrapper">
            <img src="/Me.jpg" alt="Anunita" className="hero-image" />
          </div>
        </div>
      </main>

      {/* ===== HOBBIES ===== */}
      <section id="about" className="hobbies-section">
        <div className="hobbies-side-label">INTERESTS</div>

        <div className="hobbies-header">
          <h2 className="section-title">HOBBIES</h2>
          <p className="section-subtitle">OWN LANE | OWN RACE | OWN PACE</p>
        </div>

        <div className="hobbies-wrapper">
          <button className="carousel-arrow left" onClick={handlePrev}>‹</button>

          <div className="hobbies-window">
  <div
    className="hobbies-track"
    style={{
      transform: `translateX(-${startIndex * 340}px)`
    }}
  >
    {hobbies.map((hobby, i) => {
  const CardContent = (
    <div className="card-inner">
      <div
        className="card-face front"
        style={{ backgroundImage: `url(${hobby.img})` }}
      >
        <span>{hobby.name}</span>
      </div>

      <div className="card-face back">
        <img src={hobby.img} alt={hobby.name} />
      </div>
    </div>
  );

  // If link exists (Photography), wrap the whole card
  if (hobby.link) {
    return (
      <a
        key={i}
        href={hobby.link}
        target="_blank"
        rel="noopener noreferrer"
        className="hobby-card"
      >
        {CardContent}
      </a>
    );
  }

  // Normal hobby card
  return (
    <div className="hobby-card" key={i}>
      {CardContent}
    </div>
  );
})}

  </div>
</div>


          <button className="carousel-arrow right" onClick={handleNext}>›</button>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="contact-section">
        <div className="contact-side-label">CONTACT</div>

        <div className="contact-grid">

          {/* LEFT — Professional */}
          <div className="contact-left">
            <h2 className="contact-title">GET IN TOUCH</h2>

<div className="contact-open featured">
  <div className="contact-open-title">OPEN TO</div>
  <div className="contact-open-items">
    Conversations    |    Collaborations    |     Opportunities
  </div>
</div>



            <div className="contact-info">
              <div className="contact-item">
                <FaMapMarkerAlt />
                <span>Chennai, India</span>
              </div>

              <a href="mailto:anunitaprakash103@email.com" className="contact-item link">
                <FaEnvelope />
                <span>anunitaprakash103@email.com</span>
              </a>

              <a href="/Anunita_Resume.pdf" download className="resume-btn">
                <FaFilePdf />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* DIVIDER */}
          <div className="contact-divider" />

          {/* RIGHT — Social */}
          <div className="contact-right">
            <h3 className="social-title">SOCIAL</h3>

            <div className="social-list">
              <a href="https://www.instagram.com/_.anunita._" target="_blank" rel="noopener noreferrer" className="social-item">
                <FaInstagram />
                <span>@_.anunita._</span>
              </a>

              <a href="https://twitter.com/anunitha103" target="_blank" rel="noopener noreferrer" className="social-item">
                <FaTwitter />
                <span>@anunitha103</span>
              </a>

              <a href="https://www.linkedin.com/in/anunita" target="_blank" rel="noopener noreferrer" className="social-item">
                <FaLinkedin />
                <span>anunita</span>
              </a>

              <a href="https://github.com/anunitakp" target="_blank" rel="noopener noreferrer" className="social-item">
                <FaGithub />
                <span>anunitakp</span>
              </a>
            </div>
          </div>

        </div>
      </section>

{/* ===== FOOTER ===== */}
{/* ===== FOOTER ===== */}
<footer className="footer">
  <div className="footer-center">
    <span className="footer-name">ANUNITA</span>
    <span className="footer-separator">•</span>
    <span className="footer-copy">
      © {new Date().getFullYear()} All rights reserved
    </span>
  </div>
</footer>

    </div>
  );
}

export default App;
