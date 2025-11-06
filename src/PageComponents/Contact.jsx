import { FaFacebook } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import "./Contact.css";

export default function Contact() {
  return (
    <>
      <div className="contact-container">
        <h1>Contact Me on these platforms</h1>
        <div className="contact-box">
          <FaFacebook className="social-media" id="fb" />
          <FaWhatsapp className="social-media" id="wa" />
          <FaInstagram className="social-media" id="ig" />
        </div>
      </div>
    </>
  );
}
