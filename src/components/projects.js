import projectsBg from '../projects_bg.jpg';

function ProjectCard({ title, description, tech, github, live, image }) {
  return (
    <div className="project-card">
      {image && <img src={image} alt={title + " screenshot"} style={{width: "100%", height: "auto", display: "block"}} />}
      <div className="project-body">
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>
        <div className="project-tech">
          {tech.map((t) => (
            <span key={t} className="tech-tag">{t}</span>
          ))}
        </div>
      </div>
      <div className="project-links">
        {github && (
          <a href={github} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
            GitHub
          </a>
        )}
        {live && (
          <a href={live} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
            {tech.includes("Unity") ? "Play Game" : "View on itch.io"}
          </a>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const projects = [
    {
      "title": "SkyHop Adventure",
      "description": "A 2D platformer game built in Unity where players hop across platforms in the sky. Features multiple levels and smooth controls.",
      "tech": [
        "Unity",
        "C#",
        "2D Game Dev"
      ],
      "github": "",
      "live": "https://bennyliza20.itch.io/skyhop-adventure",
      "image": "",
      "category": "Programming"
    },
    {
      "title": "Mash 'N Dash",
      "description": "A fast-paced 2D action game built in Unity. Mash your way through enemies and dash to survive as long as possible.",
      "tech": [
        "Unity",
        "C#",
        "2D Game Dev"
      ],
      "github": "",
      "live": "https://bennyliza20.itch.io/mash-n-dash",
      "image": "",
      "category": "Programming"
    },
    {
      "title": "Discrete Dreams",
      "description": "A 2D Unity game exploring creative environments and mechanics built with custom assets and unique design.",
      "tech": [
        "Unity",
        "C#",
        "2D Game Dev"
      ],
      "github": "",
      "live": "https://bennyliza20.itch.io/discretedreamsdraft",
      "image": "",
      "category": "Programming"
    },
    {
      "title": "Sprout's Forest Escape",
      "description": "A Unity 2D platformer where players collect three keys to escape a mysterious forest before a corruption timer runs out. Features enemy AI, multiple levels, and a JSON-based save system.",
      "tech": [
        "Unity",
        "C#",
        "2D Game Dev"
      ],
      "github": "",
      "live": "https://bennyliza20.itch.io/finalsproutescape",
      "image": "",
      "category": "Unity"
    },
    {
      "title": "Space Zone",
      "description": "A 2D space shooter game built in Unity. Battle enemy ships and survive the dangerous depths of space.",
      "tech": [
        "Unity",
        "C#",
        "2D Game Dev"
      ],
      "github": "",
      "live": "https://bennyliza20.itch.io/spacezone",
      "image": "",
      "category": "Programming"
    },
    {
      "title": "Java Vending Machine",
      "description": "An inventory management system built in Java simulating a vending machine with stock tracking and purchases.",
      "tech": [
        "Java",
        "OOP",
        "GitHub"
      ],
      "github": "",
      "live": "",
      "image": "",
      "category": "Programming"
    }
  ];

  return (
    <section
      id="projects"
      className="section projects"
      style={{
        backgroundImage: `url(${projectsBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      <div style={{
        position: "absolute",
        inset: 0,
        background: "rgba(10, 8, 35, 0.82)",
      }}></div>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}