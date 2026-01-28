import './About.css';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate full-stack developer with expertise in modern web technologies.
              I love creating beautiful, performant, and accessible web applications that provide
              exceptional user experiences.
            </p>
            <p>
              With a strong foundation in React, Node.js, and modern JavaScript, I specialize in
              building scalable applications that solve real-world problems. I'm constantly learning
              and exploring new technologies to stay at the forefront of web development.
            </p>
          </div>
          <div className="about-skills">
            <h3 className="skills-title">Skills & Technologies</h3>
            <div className="skills-grid">
              <div className="skill-item">React</div>
              <div className="skill-item">JavaScript</div>
              <div className="skill-item">TypeScript</div>
              <div className="skill-item">Node.js</div>
              <div className="skill-item">Three.js</div>
              <div className="skill-item">CSS/Sass</div>
              <div className="skill-item">Git</div>
              <div className="skill-item">Vite</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
