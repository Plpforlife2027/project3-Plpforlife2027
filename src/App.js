import { useState } from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Skills from "./components/skills";
import Projects from "./components/projects";
import Contact from "./components/contact";
import Footer from "./components/footer";
import "./styles.css";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <Router>
      <div className="app">
        <Navbar onSearch={setSearchTerm} />
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <About searchTerm={searchTerm} />
              <Skills searchTerm={searchTerm} />
              <Projects searchTerm={searchTerm} />
              <Contact />
            </>
          } />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}