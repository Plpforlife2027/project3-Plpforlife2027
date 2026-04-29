import { useState, useEffect } from "react";
import projectsBg from '../projects_bg.jpg';

function Modal({ repo, onClose }) {
  if (!repo) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>X</button>
        <h2 className="modal-title">{repo.name}</h2>
        <p className="modal-description">{repo.description || "No description available."}</p>
        <div className="modal-details">
          <div className="modal-stat">
            <span className="stat-label">Language</span>
            <span className="stat-value">{repo.language || "N/A"}</span>
          </div>
          <div className="modal-stat">
            <span className="stat-label">Stars</span>
            <span className="stat-value">{repo.stargazers_count}</span>
          </div>
          <div className="modal-stat">
            <span className="stat-label">Watchers</span>
            <span className="stat-value">{repo.watchers_count}</span>
          </div>
          <div className="modal-stat">
            <span className="stat-label">Issues</span>
            <span className="stat-value">{repo.open_issues_count}</span>
          </div>
          <div className="modal-stat">
            <span className="stat-label">Forks</span>
            <span className="stat-value">{repo.forks_count}</span>
          </div>
          <div className="modal-stat">
            <span className="stat-label">Updated</span>
            <span className="stat-value">{new Date(repo.updated_at).toLocaleDateString()}</span>
          </div>
        </div>
        <div style={{ marginTop: "1.5rem" }}>
          <button
            className="btn btn-primary"
            onClick={() => window.open(repo.html_url, "_blank")}
          >
            View on GitHub
          </button>
        </div>
      </div>
    </div>
  );
}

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
          <button
            className="btn btn-outline btn-sm"
            onClick={() => window.open(github, "_blank")}
          >
            GitHub
          </button>
        )}
        {live && (
          <button
            className="btn btn-primary btn-sm"
            onClick={() => window.open(live, "_blank")}
          >
            Play Game
          </button>
        )}
      </div>
    </div>
  );
}

function RepoCard({ repo, onClick }) {
  return (
    <div className="project-card repo-card">
      <div className="project-body">
        <h3 className="project-title">{repo.name}</h3>
        <p className="project-description">
          {repo.description || "No description available."}
        </p>
        <div className="project-tech">
          {repo.language && <span className="tech-tag">{repo.language}</span>}
          <span className="tech-tag">Stars: {repo.stargazers_count}</span>
        </div>
      </div>
      <div className="project-links">
        <button
          className="btn btn-outline btn-sm"
          onClick={() => window.open(repo.html_url, "_blank")}
        >
          View on GitHub
        </button>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => onClick(repo)}
        >
          Details
        </button>
      </div>
    </div>
  );
}

export default function Projects({ searchTerm }) {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("All");
  const [repos, setRepos] = useState([]);
  const [repoSearch, setRepoSearch] = useState("");
  const [selectedRepo, setSelectedRepo] = useState(null);
  const [highlighted, setHighlighted] = useState(false);
  const [loadingRepos, setLoadingRepos] = useState(true);

  const myProjects = [
    {
      title: "SkyHop Adventure",
      description: "A 2D platformer game built in Unity where players hop across platforms in the sky.",
      tech: ["Unity", "C#", "2D Game Dev"],
      github: "",
      live: "https://bennyliza20.itch.io/skyhop-adventure",
    },
    {
      title: "Mash N Dash",
      description: "A fast-paced 2D action game built in Unity. Mash through enemies and dash to survive.",
      tech: ["Unity", "C#", "2D Game Dev"],
      github: "",
      live: "https://bennyliza20.itch.io/mash-n-dash",
    },
    {
      title: "Discrete Dreams",
      description: "A 2D Unity game exploring creative environments and mechanics built with custom assets.",
      tech: ["Unity", "C#", "2D Game Dev"],
      github: "",
      live: "https://bennyliza20.itch.io/discretedreamsdraft",
    },
    {
      title: "Sprout Escape",
      description: "A 2D Unity game where you help a sprout escape through challenging levels.",
      tech: ["Unity", "C#", "2D Game Dev"],
      github: "",
      live: "https://bennyliza20.itch.io/finalsproutescape",
    },
    {
      title: "Space Zone",
      description: "A 2D space shooter game built in Unity. Battle enemy ships and survive.",
      tech: ["Unity", "C#", "2D Game Dev"],
      github: "",
      live: "https://bennyliza20.itch.io/spacezone",
    },
    {
      title: "Java Vending Machine",
      description: "An inventory management system built in Java simulating a vending machine.",
      tech: ["Java", "OOP", "GitHub"],
      github: "https://github.com/prodcautious/javatermproject",
      live: "",
    },
  ];

  const tags = ["All", "Unity", "C#", "2D Game Dev", "Java", "OOP"];

  useEffect(() => {
    fetch("https://api.github.com/users/Plpforlife2027/repos?sort=updated&per_page=6")
      .then((res) => res.json())
      .then((data) => {
        setRepos(Array.isArray(data) ? data : []);
        setLoadingRepos(false);
      })
      .catch(() => setLoadingRepos(false));
  }, []);

  useEffect(() => {
    if (searchTerm && (
      "projects".includes(searchTerm.toLowerCase()) ||
      myProjects.some((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.tech.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    )) {
      setHighlighted(true);
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    } else {
      setHighlighted(false);
    }
  }, [searchTerm]);

  const filteredProjects = myProjects.filter((p) => {
    const matchesTag = activeTag === "All" || p.tech.includes(activeTag);
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.tech.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchesTag && matchesSearch;
  });

  const filteredRepos = repos.filter((r) =>
    r.name.toLowerCase().includes(repoSearch.toLowerCase()) ||
    (r.language && r.language.toLowerCase().includes(repoSearch.toLowerCase()))
  );

  return (
    <section
      id="projects"
      className={`section projects ${highlighted ? "section-highlighted" : ""}`}
      style={{
        backgroundImage: `url(${projectsBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      <div style={{ position: "absolute", inset: 0, background: "rgba(10, 8, 35, 0.82)" }}></div>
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
          {filteredProjects.length > 0 ? (
            filteredProjects.map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))
          ) : (
            <p style={{ color: "#a89cff" }}>No projects found.</p>
          )}
        </div>

        <h2 className="section-title" style={{ marginTop: "4rem" }}>GitHub Repos</h2>
        <div className="projects-search">
          <input
            type="text"
            placeholder="Search repos by name or language..."
            value={repoSearch}
            onChange={(e) => setRepoSearch(e.target.value)}
            className="search-input"
          />
        </div>
        {loadingRepos ? (
          <p style={{ color: "#a89cff" }}>Loading repos...</p>
        ) : (
          <div className="projects-grid">
            {filteredRepos.length > 0 ? (
              filteredRepos.map((repo) => (
                <RepoCard key={repo.id} repo={repo} onClick={setSelectedRepo} />
              ))
            ) : (
              <p style={{ color: "#a89cff" }}>No repos found.</p>
            )}
          </div>
        )}
      </div>
      {selectedRepo && (
        <Modal repo={selectedRepo} onClose={() => setSelectedRepo(null)} />
      )}
    </section>
  );
}