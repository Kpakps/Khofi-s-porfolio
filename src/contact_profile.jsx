import { FaFacebook } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import "./contact_profile.css";

export default function Cprofle() {
  return (
    <>
      <div className="contact-container-cprofile">
        <div className="profile-cprofile">
          <img src="/Profile-Images/Profile.jpeg" alt="Profile" width="200" />
        </div>
        <h1>Contact Me on these platforms</h1>
        <div className="contact-box-cprofile">
          <FaFacebook className="social-media" id="fb" />
          <FaWhatsapp className="social-media" id="wa" />
          <FaInstagram className="social-media" id="ig" />
        </div>
        <p>Trust me I got you on the right design</p>
      </div>

      <div className="text-note">
        <p>NAME: JOHN DOE</p>
        <p>EMAIL: johndoe@example.PageComponent Tell:</p>
        <p> +233##-####-####</p>
      </div>
    </>
  );
}
