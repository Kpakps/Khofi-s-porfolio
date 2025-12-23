import { useState } from "react";
import "./About.css";

export default function About() {
  const [openSkill, setOpenSkill] = useState(null);
  ///////////////////////////////////////////////////////////////////
  const skills = [
    {
      id: "brand-identity",
      title: "Brand Identity Designer",
      description:
        "Focuses on creating the visual identity of a company, including logos, color schemes, typography, and brand guidelines, to communicate the brand's personality and values across all media.",
      images: "/Profile-Images/Profile.jpeg",
    },
    {
      id: "marketing-advertising",
      title: "Marketing & Advertising Designer",
      description:
        "Specializes in creating assets for promotional strategies, such as flyers, social media graphics, print and digital ads, brochures, billboards, and email templates.",
      images: "/Profile-Images/Profile.jpeg",
    },
    {
      id: "ui-ux",
      title: "User Interface (UI) & User Experience (UX) Designer",
      description:
        "Designs the visual look and interactive elements of websites, apps, and software to ensure they are intuitive, aesthetically pleasing, and user-friendly.",
      images: "/Profile-Images/Profile.jpeg",
    },
    {
      id: "publication",
      title: "Publication Designer",
      description:
        "Works on long-form, public distribution media, both print and digital. This includes designing the layout and typography for books, magazines, newspapers, and catalogs.",
      images: "/Profile-Images/Profile.jpeg",
    },
    {
      id: "packaging",
      title: "Packaging Designer",
      description:
        "Creates the visual and structural design for physical product packaging, labels, and containers, balancing aesthetic appeal with functionality and regulatory requirements.",
      images: "/Profile-Images/Profile.jpeg",
    },
    {
      id: "motion-graphics",
      title: "Motion Graphics Designer pro",
      description:
        "Creates graphics that are in motion, such as animated logos, explainer videos, title sequences for film and TV, GIFs, and other dynamic content for various digital platforms.",
      images: "/Images/car.jpg",
    },
    {
      id: "environmental",
      title: "Environmental Graphic Designer",
      description:
        "Designs visual elements in physical spaces to enhance the user experience, including signage, wall murals, museum exhibitions, office branding, and public transportation navigation aids.",
      images: "/Images/tree.jpg",
    },
    {
      id: "art-illustration",
      title: "Art and Illustration Designer",
      description:
        "Creates original artwork and illustrations for commercial purposes, such as t-shirt designs, book covers, album art, stock images, and technical illustrations.",
      images: "/Profile-Images/Profile.jpeg",
    },
    {
      id: "infographic-data",
      title: "Infographic & Data Visualization Designer",
      description:
        "Translates complex data and information into easy-to-understand and visually appealing graphics.",
      images: "/Profile-Images/Profile.jpeg",
    },
    {
      id: "generalist-freelancer",
      title: "Generalist/Freelancer",
      description:
        "A designer who takes on a variety of projects across different disciplines, often working independently for multiple clients.",
      images: "/Profile-Images/Profile.jpeg",
    },
    {
      id: "generalist-freelancer-9",
      title: "Movie Maker",
      description:
        "A designer who takes on a variety of projects across movie disciplines, often working independently for multiple clients ☺️☺️☺️.",
      images: "/Profile-Images/Profile.jpeg",
    },
  ];
  //////////////////////////////////////////////////////////////////////////////////
  const handleToggle = (id) => {
    setOpenSkill(openSkill === id ? null : id);
  };

  return (
    <div className="about-container">
      <div className="intro">
        <h2>Hey, I’m John Doe 👋</h2>
        <p>
          I’m a passionate designer who brings creativity and precision to every
          project.
        </p>
      </div>

      <div className="card-grid">
        {skills.map((skill) => (
          <div key={skill.id} className="skill-card">
            <img src={skill.images} alt={skill.title} className="skill-img" />
            <h3 className="skill-title">{skill.title}</h3>

            <button
              className="toggle-btn"
              onClick={() => handleToggle(skill.id)}
            >
              {openSkill === skill.id ? "Hide Details ▲" : "View Details ▼"}
            </button>

            <div
              className={`skill-description ${
                openSkill === skill.id ? "open" : ""
              }`}
            >
              <p>{skill.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
