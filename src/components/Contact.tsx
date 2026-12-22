import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Phone</h4>
            <p>
              <a href="tel:+919260353570" data-cursor="disable">
                +91 92603 53570
              </a>
            </p>
            <h4>Email</h4>
            <p>
              <a href="mailto:premanandgawali@gmail.com" data-cursor="disable">
                premanandgawali@gmail.com
              </a>
            </p>
            <h4>Location</h4>
            <p>Ulhasnagar, Maharashtra (Mumbai Region)</p>
            <h4>Education</h4>
            <p>
              B.E. Computer Engineering | Mumbai University (WIET) | Sem 8 SGPI:
              8.33/10.0
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/Premanand-aiml"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/premanand-gawali-4a3401419"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Premanand Gawali</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
