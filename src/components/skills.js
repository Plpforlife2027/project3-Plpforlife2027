import downloadBg from '../download.jpg';

function SkillBadge({ name }) {
  return <span className="skill-badge">{name}</span>;
}

function SkillCategory({ title, skills }) {
  return (
    <div className="skill-card">
      <h3 className="skill-category-title">{title}</h3>
      <div className="skill-badges">
        {skills.map((skill) => (
          <SkillBadge key={skill} name={skill} />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const skillGroups = [
    {
      title: "Languages",
      skills: ["JavaScript", "Python", "Java", "HTML", "CSS"],
    },
    {
      title: "Frameworks & Libraries",
      skills: ["React", "Node.js", "Express"],
    },
    {
      title: "Tools & Platforms",
      skills: ["Git", "GitHub", "VS Code", "Unity", "C#"],
    },
  ];

  return (
    <section
      id="skills"
      className="section skills"
      style={{
        backgroundImage: `url(${downloadBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      <div style={{
        position: "absolute",
        inset: 0,
        background: "rgba(10, 8, 35, 0.85)",
      }}></div>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <SkillCategory key={group.title} title={group.title} skills={group.skills} />
          ))}
        </div>
      </div>
    </section>
  );
}