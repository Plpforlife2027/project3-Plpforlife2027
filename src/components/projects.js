import { useRef, useState } from "react";
import useAnimation from "../useAnimation";
import { scenes, WIDTH, HEIGHT } from "../scenes";
import chessImage from "../images/chess.jpg";
import stepsImage from "../images/daily-steps.jpg";
import stepsClip from "../images/daily-steps.webp";
import courtImage from "../images/court.jpg";
import courtClip from "../images/pump-fake.webp";
import robotImage from "../images/robot-coder.jpg";
import robotClip from "../images/robot-coder.webp";
import subwayImage from "../images/subway.jpg";
import zombieImage from "../images/zombies.jpg";

// Set image to show a real screenshot in place of the animated scene.
// Add a clip to play it there instead; people who prefer less motion still get the image.
const FEATURED = [
  {
    title: "Arena Netcode",
    description: "An online multiplayer arena, from the networking up to accounts, matchmaking and a stats site. At 100 ms ping with 5% packet loss, your moves still show in 6–43 ms instead of 245–279 ms.",
    tech: ["C#", ".NET", "Unity", "PostgreSQL", "React"],
    github: "https://github.com/Plpforlife2027/arena-netcode",
    live: "",
    image: "",
    scene: "arena",
  },
  {
    title: "Daily Steps",
    description: "A web app that shows everyday routines one step at a time, with pictures, help when you're stuck, and a voice that reads aloud. Make your own routines, share them in a link, and use them without internet.",
    tech: ["TypeScript", "React", "Playwright"],
    github: "https://github.com/Plpforlife2027/daily-steps",
    live: "https://plpforlife2027.github.io/daily-steps/",
    liveLabel: "Open App",
    image: stepsImage,
    clip: stepsClip,
    showWhole: true, // the buttons sit at the bottom
    scene: "",
  },
  {
    title: "Chess Engine",
    description: "A chess AI written from scratch, with a 3D board in Unity to play against it. It's rated about 2040 on the CCRL Blitz computer scale, measured over 300 games.",
    tech: ["C++20", "CMake", "Unity"],
    github: "https://github.com/Plpforlife2027/chess-engine",
    live: "https://github.com/Plpforlife2027/chess-engine/releases/latest",
    liveLabel: "Download Game",
    image: chessImage,
    scene: "",
  },
  {
    title: "Subway Predictor",
    description: "Machine learning that predicts how busy all 424 New York subway stations will be, hour by hour, one week ahead. On holidays it halves the error of the best simple guess.",
    tech: ["Python", "pandas", "scikit-learn"],
    github: "https://github.com/Plpforlife2027/subway-predictor",
    live: "https://plpforlife2027.github.io/subway-predictor/",
    liveLabel: "Open App",
    image: subwayImage,
    showWhole: true, // a chart, so never crop it
    scene: "",
  },
  {
    title: "Robot Coder",
    description: "A Minecraft mod for kids who have never coded. They write a short program in a language made for beginners, and a robot carries it out in the game. Mistakes are explained, and three lessons teach loops and decisions.",
    tech: ["Java", "Fabric", "Gradle"],
    github: "https://github.com/Plpforlife2027/robot-coder",
    live: "https://github.com/Plpforlife2027/robot-coder/releases/latest",
    liveLabel: "Download Mod",
    image: robotImage,
    clip: robotClip,
    showWhole: true, // the code is on the left edge
    scene: "",
  },
  {
    title: "VR Zombie Shooter",
    description: "Grab a rifle, aim with your hands, and stop nine zombies before they reach you. They find their way around obstacles, and code moves their bones to walk, attack, stumble and fall. The Windows version plays with a mouse and keyboard.",
    tech: ["Unity 6", "C#", "XR Interaction Toolkit"],
    github: "https://github.com/Plpforlife2027/CS357-Project2-VR-Zombie-Shooter",
    live: "https://github.com/Plpforlife2027/CS357-Project2-VR-Zombie-Shooter/releases/latest",
    liveLabel: "Download Game",
    image: zombieImage,
    scene: "",
  },
];

const MORE = [
  {
    title: "Full Court Countdown",
    description: "VR basketball against a skeleton that jumps at your shots. Throw the ball with your own hand, dunk up close, or pump fake: the skeleton jumps early, and you get an open shot. The Windows version plays with a keyboard and mouse.",
    tech: ["Unity 6", "C#", "XR Interaction Toolkit"],
    github: "https://github.com/Plpforlife2027/full-court-countdown",
    live: "https://github.com/Plpforlife2027/full-court-countdown/releases/latest",
    liveLabel: "Download Game",
    image: courtImage,
    clip: courtClip,
    showWhole: true, // the labels sit in the corner
    scene: "",
  },
  {
    title: "AR Basketball",
    description: "Shoot hoops through your phone's camera. Time the meter and release in the green, and the ball flies a real ballistic arc to the hoop.",
    tech: ["Unity", "C#", "AR Foundation"],
    github: "https://github.com/Plpforlife2027/Basketball-AR-GAME-",
    live: "",
    image: "",
    scene: "basketball",
  },
  {
    title: "SkyHop Adventure",
    description: "A 2D platformer game built in Unity where players hop across platforms in the sky. Features multiple levels and smooth controls.",
    tech: ["Unity", "C#", "2D Game Dev"],
    github: "",
    live: "https://bennyliza20.itch.io/skyhop-adventure",
    image: "",
    scene: "skyhop",
  },
  {
    title: "Mash 'N Dash",
    description: "A fast-paced 2D action game built in Unity. Mash your way through enemies and dash to survive as long as possible.",
    tech: ["Unity", "C#", "2D Game Dev"],
    github: "",
    live: "https://bennyliza20.itch.io/mash-n-dash",
    image: "",
    scene: "mash",
  },
  {
    title: "Discrete Dreams",
    description: "A 2D Unity game exploring creative environments and mechanics built with custom assets and unique design.",
    tech: ["Unity", "C#", "2D Game Dev"],
    github: "",
    live: "https://bennyliza20.itch.io/discretedreamsdraft",
    image: "",
    scene: "dreams",
  },
  {
    title: "Sprout's Forest Escape",
    description: "A Unity 2D platformer where players collect three keys to escape a mysterious forest before a corruption timer runs out. Features enemy AI, multiple levels, and a JSON-based save system.",
    tech: ["Unity", "C#", "2D Game Dev"],
    github: "",
    live: "https://bennyliza20.itch.io/finalsproutescape",
    image: "",
    scene: "sprout",
  },
  {
    title: "Space Zone",
    description: "A 2D space shooter game built in Unity. Battle enemy ships and survive the dangerous depths of space.",
    tech: ["Unity", "C#", "2D Game Dev"],
    github: "",
    live: "https://bennyliza20.itch.io/spacezone",
    image: "",
    scene: "space",
  },
  {
    title: "Java Vending Machine",
    description: "An inventory management system built in Java simulating a vending machine with stock tracking and purchases.",
    tech: ["Java", "OOP", "GitHub"],
    github: "",
    live: "",
    image: "",
    scene: "vending",
  },
];

function Scene({ name }) {
  const ref = useRef(null);
  const pointer = useRef(null);

  useAnimation(ref, (time) => {
    scenes[name](ref.current.getContext("2d"), time, pointer.current);
  });

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointer.current = { y: (e.clientY - rect.top) / rect.height };
  };

  return (
    <canvas
      ref={ref}
      width={WIDTH}
      height={HEIGHT}
      aria-hidden="true"
      onPointerMove={onMove}
      onPointerLeave={() => { pointer.current = null; }}
    />
  );
}

const PROJECTS = [...FEATURED, ...MORE];

function Thumbnail({ image, name }) {
  const draw = (canvas) => {
    if (canvas) scenes[name](canvas.getContext("2d"), 2.4);
  };
  if (image) return <img src={image} alt="" />;
  return <canvas ref={draw} width={WIDTH} height={HEIGHT} aria-hidden="true" />;
}

// One group of project buttons. "first" is where the group starts in PROJECTS.
function ProjectList({ label, className, projects, first, selected, onSelect }) {
  const tabs = useRef([]);
  const current = selected - first;
  const hasSelected = current >= 0 && current < projects.length;

  const onKeyDown = (e) => {
    const count = projects.length;
    const from = tabs.current.indexOf(e.target);
    const next = {
      ArrowDown: (from + 1) % count,
      ArrowRight: (from + 1) % count,
      ArrowUp: (from + count - 1) % count,
      ArrowLeft: (from + count - 1) % count,
      Home: 0,
      End: count - 1,
    }[e.key];
    if (next === undefined || from < 0) return;
    e.preventDefault();
    onSelect(first + next);
    tabs.current[next].focus();
  };

  return (
    <div className={`project-list ${className}`} role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {projects.map((p, i) => (
        <button
          key={p.title}
          ref={(el) => { tabs.current[i] = el; }}
          id={`project-tab-${first + i}`}
          role="tab"
          aria-selected={i === current}
          aria-controls="project-panel"
          tabIndex={i === (hasSelected ? current : 0) ? 0 : -1}
          onClick={() => onSelect(first + i)}
        >
          <Thumbnail image={p.image} name={p.scene} />
          <span>{p.title}</span>
        </button>
      ))}
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(0);
  const stage = useRef(null);
  const project = PROJECTS[selected];

  // Some buttons sit below the project screen, so bring it back into view.
  const select = (i) => {
    setSelected(i);
    stage.current.scrollIntoView({ block: "nearest" });
  };

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-layout">
          <div className="project-stage" ref={stage} role="tabpanel" id="project-panel" aria-labelledby={`project-tab-${selected}`}>
            <div className="project-screen">
              {project.image
                ? (
                  <picture key={project.title}>
                    {project.clip && <source srcSet={project.clip} media="(prefers-reduced-motion: no-preference)" />}
                    <img src={project.image} alt={`${project.title} ${project.clip ? "clip" : "screenshot"}`} className={project.showWhole ? "show-whole" : undefined} />
                  </picture>
                )
                : <Scene key={project.scene} name={project.scene} />}
            </div>
            <div className="project-info">
              <div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <p className="project-tech">{project.tech.join(" · ")}</p>
              </div>
              {(project.live || project.github) && (
                <div className="project-links">
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary">{project.liveLabel ?? "Play Game"}</a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-primary">View Code</a>
                  )}
                </div>
              )}
            </div>
          </div>
          <ProjectList label="Featured projects" className="featured" projects={FEATURED} first={0} selected={selected} onSelect={select} />
        </div>
        <h3 className="more-title">More games and projects</h3>
        <ProjectList label="More games and projects" className="more" projects={MORE} first={FEATURED.length} selected={selected} onSelect={select} />
      </div>
    </section>
  );
}
