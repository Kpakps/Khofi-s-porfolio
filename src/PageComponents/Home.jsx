import { useState } from "react";
import "./Home.css";

export default function Home() {
  const [open, setOpen] = useState(false);

  function toggleInfo() {
    setOpen(!open);
  }

  return (
    <div className="profile-pic-container">
      <div className="profile-container">
        <div className="image-container">
          <img src="/Profile-Images/Profile.jpeg" alt="Profile" width="200" />
          <p onClick={toggleInfo} className="read-more">
            {open ? "Hide Info ▲" : "Show Info ▼"}
          </p>
          <div className={`info-box ${open ? "open" : ""}`}>
            <p>
              <b>Hello Mate, I'm Khofi</b>
            </p>
            <p>
              <i>A Graphic designer</i>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
