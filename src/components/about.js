import aboutBg from '../about_bg.jpg';

export default function About() {
  return (
    <section
      id="about"
      className="section about"
      style={{
        backgroundImage: `url(${aboutBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      <div style={{
        position: "absolute",
        inset: 0,
        background: "rgba(5, 5, 25, 0.82)",
      }}></div>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a Game Development student at Pace University passionate about building clean,
              user-friendly web applications. I enjoy solving complex problems
              and turning ideas into real, working software.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies,
              working on personal projects, or collaborating with others to
              create meaningful digital experiences.
            </p>
            <div className="about-details">
              <div className="detail-item">
                <span className="detail-label">School</span>
                <span className="detail-value">Pace University</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Major</span>
                <span className="detail-value">Game Development</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email</span>
                <span className="detail-value">benny.lgonzalez20@gmail.com</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Available</span>
                <span className="detail-value">For internships & projects</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}