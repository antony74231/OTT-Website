import "../pages/pages.css";

function About() {
  return (
    <div className="page-container">
      <h2 id="about">About Us</h2>

      <p>
        We are a passionate team focused on building modern digital experiences
        with creativity, innovation, and user-centered design. Our projects blend
        functionality with visual aesthetics, offering smooth and meaningful
        experiences.
      </p>

      <div className="page-card">
        <h3>Our Mission</h3>
        <p>
          To provide powerful digital solutions that create value and help
          businesses evolve in today’s fast-changing world.
        </p>
      </div>

      <div className="page-card">
        <h3>What We Do</h3>
        <ul className="page-list">
          <li>✔ Full-stack development</li>
          <li>✔ UI/UX design & branding</li>
          <li>✔ Cloud-based application development</li>
          <li>✔ Secure, scalable architectures</li>
        </ul>
      </div>

      <div className="page-card">
        <h3>Why Choose Us?</h3>
        <p>
          We focus on delivering solutions that are innovative, reliable, and
          user-friendly. Your vision becomes our mission.
        </p>
      </div>

      <hr />
    </div>
  );
}

export default About;
