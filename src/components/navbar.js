import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView();
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">Benny Lizardo</div>
      <button className="nav-toggle" aria-label="Navigation menu" aria-expanded={open} aria-controls="portfolio-nav" onClick={() => setOpen(!open)}>
        {open ? "✕" : "☰"}
      </button>
      <ul id="portfolio-nav" className={`nav-links ${open ? "open" : ""}`}>
        <li><button onClick={() => scrollTo("about")}>About</button></li>
        <li><button onClick={() => scrollTo("skills")}>Skills</button></li>
        <li><button onClick={() => scrollTo("projects")}>Projects</button></li>
        <li><button onClick={() => scrollTo("contact")}>Contact</button></li>
      </ul>
    </nav>
  );
}