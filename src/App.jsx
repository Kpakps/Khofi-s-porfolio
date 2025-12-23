import { Routes, Route, Link } from "react-router-dom";
import Home from "./PageComponents/Home.jsx";
import About from "./PageComponents/About.jsx";
import Project from "./PageComponents/Project.jsx";
import "./App.css";
import Navbar from "./PageComponents/Navbar.jsx";
import Contact from "./PageComponents/Contact.jsx";
import Cprofle from "./contact_profile.jsx";

function App() {
  return (
    <>
      <Navbar />

      {/*<Home />
      <About />
      <Project />
      <Contact />*/}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<Project />} />
        <Route path="/contact" element={<Cprofle />} />
      </Routes>
    </>
  );
}

export default App;
