import { useState } from "react";
import projectsBg from '../projects_bg.jpg';

function ProjectCard({ title, description, tech, github, live }) {
  return (
    <div className="project-card">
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
            Play Game
          </a>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("All");

  const allProjects = [
    {
      title: "SkyHop Adventure",
      description: "A 2D platformer game built in Unity where players hop across platforms in the sky. Features multiple levels and smooth controls.",
      tech: ["Unity", "C#", "2D Game Dev"],
      github: "",
      live: "https://bennyliza20.itch.io/skyhop-adventure",
    },
    {
      title: "Mash 'N Dash",
      description: "A fast-paced 2D action game built in Unity. Mash your way through enemies and dash to survive as long as possible.",
      tech: ["Unity", "C#", "2D Game Dev"],
      github: "",
      live: "https://bennyliza20.itch.io/mash-n-dash",
    },
    {
      title: "Discrete Dreams",
      description: "A 2D Unity game exploring creative environments and mechanics built with custom assets and unique design.",
      tech: ["Unity", "C#", "2D Game Dev"],
      github: "",
      live: "https://bennyliza20.itch.io/discretedreamsdraft",
    },
    {
      title: "Sprout Escape",
      description: "A 2D Unity game where you help a sprout escape through challenging levels full of obstacles and puzzles.",
      tech: ["Unity", "C#", "2D Game Dev"],
      github: "",
      live: "https://bennyliza20.itch.io/finalsproutescape",
    },
    {
      title: "Space Zone",
      description: "A 2D space shooter game built in Unity. Battle enemy ships and survive the dangerous depths of space.",
      tech: ["Unity", "C#", "2D Game Dev"],
      github: "",
      live: "https://bennyliza20.itch.io/spacezone",
    },
    {
      title: "Java Vending Machine",
      description: "An inventory management system built in Java simulating a vending machine with stock tracking and purchases.",
      tech: ["Java", "OOP", "GitHub"],
      github: "https://github.com/prodcautious/javatermproject",
      live: "",
    },
  ];

  const tags = ["All", "Unity", "C#", "2D Game Dev", "Java", "OOP"];

  const filtered = allProjects.filter((p) => {
    const matchesTag = activeTag === "All" || p.tech.includes(activeTag);
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.tech.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchesTag && matchesSearch;
  });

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

        <div className="projects-search">
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="tag-filters">
          {tags.map((tag) => (
            <button
              key={tag}
              className={`tag-btn ${activeTag === tag ? "active" : ""}`}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.length > 0 ? (
            filtered.map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))
          ) : (
            <p style={{ color: "#a89cff", gridColumn: "1/-1" }}>No projects found.</p>
          )}
        </div>
      </div>
    </section>
  );
}