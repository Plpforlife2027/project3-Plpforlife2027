import { useState, useEffect } from "react";
import aboutBg from '../about_bg.jpg';

export default function About({ searchTerm }) {
  const [profile, setProfile] = useState(null);
  const [highlighted, setHighlighted] = useState(false);

  useEffect(() => {
    fetch("https://api.github.com/users/Plpforlife2027")
      .then((res) => res.json())
      .then((data) => setProfile(data));
  }, []);

  useEffect(() => {
    if (searchTerm && (
      "about".includes(searchTerm.toLowerCase()) ||
      "benny".includes(searchTerm.toLowerCase()) ||
      "pace".includes(searchTerm.toLowerCase())
    )) {
      setHighlighted(true);
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    } else {
      setHighlighted(false);
    }
  }, [searchTerm]);

  return (
    <section
      id="about"
      className={`section about ${highlighted ? "section-highlighted" : ""}`}
      style={{
        backgroundImage: `url(${aboutBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      <div style={{ position: "absolute", inset: 0, background: "rgba(5, 5, 25, 0.82)" }}></div>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            {profile && (
              <div className="github-profile">
                <img src={profile.avatar_url} alt="GitHub Avatar" className="github-avatar" />
                <div className="github-stats">
                  <div className="github-stat">
                    <span className="stat-number">{profile.public_repos}</span>
                    <span className="stat-label">Public Repos</span>
                  </div>
                  <div className="github-stat">
                    <span className="stat-number">{profile.followers}</span>
                    <span className="stat-label">Followers</span>
                  </div>
                  <div className="github-stat">
                    <span className="stat-number">{profile.following}</span>
                    <span className="stat-label">Following</span>
                  </div>
                </div>
              </div>
            )}
            <p>
              I'm a Computer Science student at Pace University passionate about building clean,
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
                <span className="detail-value">Computer Science</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email</span>
                <span className="detail-value">benny.lgonzalez20@gmail.com</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Available</span>
                <span className="detail-value">For internships & projects</span>
              </div>
              {profile && (
                <div className="detail-item">
                  <span className="detail-label">GitHub</span>
                  <span className="detail-value" style={{ color: "#6c63ff" }}>
                    {profile.login}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}