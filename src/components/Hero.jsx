import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        
        {/* 💻 Shining Code Box */}
        <div className="code-box">
          <pre className="shining-code">
{`public class Developer {
    String name = "Punith Gowda HM";
    String role = "Full Stack Developer";
    String passion = "Innovation & Learning";

    void displayGoals() {
        System.out.println("AI Integration, Cloud Mastery, Open Source");
    }
}`}
          </pre>
        </div>

        {/* 🌟 Text Box */}
        <div className="text-box">
          <h1>Where <span>Innovation</span> Meets Code</h1>
          <p>
            I'm a passionate Computer Science graduate who loves turning ideas into real-world solutions. 
            With skills in <strong>Java</strong>, <strong>Python</strong>, and other cutting-edge technologies, 
            I blend creativity and logic to craft impactful, meaningful applications.
          </p>
          <p className="tagline"><i>Dream it. Code it. Build the Future.</i></p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
