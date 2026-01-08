import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />

      {/* About Section */}
      <section className="about" id="about">
        <h2>About Me</h2>
        <p>
          Motivated and detail-oriented Computer Science graduate with strong
          programming, analytical, and problem-solving skills. I am a persistent
          seeker of learning, determined to become a better person with every
          step in my career. I want to work in an organization where I can make
          the best utilization of my skills, make worthy contributions, and
          enhance my skills.
        </p>
      </section>

      {/* Skills Section */}
      <section className="skills" id="skills">
        <h2>My Skills</h2>
        <div className="skills-grid">
          {[
            { name: "Python", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
            { name: "Java", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
            { name: "Spring Boot", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
            { name: "JavaScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
            { name: "SQL", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
            { name: "React", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
            { name: "HTML5", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
            { name: "CSS3", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
            { name: "Git", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
            { name: "GitHub", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
          ].map((skill, index) => (
            <div className="skill-card fade-up" key={index}>
              <img src={skill.img} alt={skill.name} />
              <p>{skill.name}</p>
            </div>
          ))}
        </div>
      </section>

{/* Education Section */}
<section className="education" id="education">
  <h2>Education</h2>
  <div className="education-container">
    <div className="education-card">
      <h3>Bachelor of Engineering in Computer Science</h3>
      <p>Mysuru Royal Institute of Technology, Mysore — 2020 - 2025</p>
      <p>CGPA: 7.20</p>
    </div>
    <div className="education-card">
      <h3>Pre-University Course (PUC)</h3>
      <p>BGS PU Science College, Pandavapura — 2019 - 2021</p>
      <p>Percentage: 77.2%</p>
    </div>
    <div className="education-card">
      <h3>High School</h3>
      <p>BGS High School, Pandavapura — 2019</p>
      <p>Percentage: 81%</p>
    </div>
  </div>
</section>

    {/* Portfolio Section */}
<section className="portfolio" id="portfolio">
  <h2>My Portfolio</h2>
  <div className="portfolio-grid">
    {[
      {
        title: "Personal Portfolio Website",
        description:
          "A responsive portfolio built using React and CSS showcasing my skills and projects.",
        img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        link: "https://yourportfolio.netlify.app", // ✅ Replace with your live site
      },
      {
        title: "Home Automation Arduino",
        description:
          "Smart home automation system using Arduino, enabling remote control of appliances through mobile app interface with sensor integration.",
        img: "https://cdn-icons-png.flaticon.com/512/11470/11470245.png",
        link: "https://github.com/hmpunithgowda/Home-Automation.git", // ✅ GitHub repo link
      },
      {
        title: "Signature Verification using OpenCV",
        description:
          "Developed a signature verification system using OpenCV by extracting key features from a signature image and comparing them to verify authenticity.",
        img: "https://cdn-icons-png.flaticon.com/512/10084/10084680.png",
        link: "github.com/hmpunithgowda", // ✅ GitHub repo link
      },
      {
        title: "Construction Warehouse Management System",
        description:
          "Built a Construction Warehouse Management System (CWMS) with Flask to effectively manage and track construction materials, tools, and inventory.",
        img: "https://uxwing.com/wp-content/themes/uxwing/download/logistics-shipping-delivery/warehouse-icon.svg",
        link: "https://github.com/yourusername/construction-warehouse-system", // ✅ GitHub repo link
      },
    ].map((project, index) => (
      <div className="portfolio-card fade-up" key={index}>
        <img src={project.img} alt={project.title} className="project-icon" />
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <a
          href={project.link}
          className="btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Project
        </a>
      </div>
    ))}
  </div>
</section>

    {/* Contact Section */}
<section className="contact" id="contact">
  <h2>Contact Me</h2>
  <p>Let’s connect! You can reach out to me through the following platforms 👇</p>

  <div className="contact-container">
    <div className="contact-card">
      <img
        src="https://cdn-icons-png.flaticon.com/512/732/732200.png"
        alt="email"
      />
      <h3>Email</h3>
      <a href="mailto:youremail@example.com">hmpunithgowda15@gmail.com.com</a>
    </div>

    <div className="contact-card">
      <img
        src="https://cdn-icons-png.flaticon.com/512/3536/3536505.png"
        alt="LinkedIn"
      />
      <h3>LinkedIn</h3>
      <a
        href="https://www.linkedin.com/in/punith-gowda-hm"
        target="_blank"
        rel="noopener noreferrer"
      >
        https://www.linkedin.com/in/punith-gowda-hm
      </a>
    </div>

    <div className="contact-card">
      <img
        src="https://cdn-icons-png.flaticon.com/512/733/733553.png"
        alt="GitHub"
      />
      <h3>GitHub</h3>
      <a
        href="https://github.com/hmpunithgowda"
        target="_blank"
        rel="noopener noreferrer"
      >
        github.com/hmpunithgowda
      </a>
    </div>

    <div className="contact-card">
      <img
        src="https://cdn-icons-png.flaticon.com/512/5968/5968841.png"
        alt="Phone"
      />
      <h3>Phone</h3>
      <a href="tel:+911234567890">+91 9686483334</a>
    </div>
  </div>
</section>

{/* Footer Section */}
<footer className="footer fade-up">
  <p>© 2025 Punith Gowda HM. All rights reserved.</p>
  <p>"Turning ideas into reality, one line of code at a time."</p>
  <p className="patriotic">🇮🇳 Jai Hind! Jai Bharat! 🇮🇳</p>
</footer>




          


    </>
  );
}

export default App;
