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
                +91-9260353570
              </a>
            </p>
            <h4>Email</h4>
            <p>
              <a href="mailto:premanandgawali@gmail.com" data-cursor="disable">
                premanandgawali@gmail.com
              </a>
            </p>
            <h4>Education</h4>
            <p>BE in Computer Science | Mumbai University (WIET) | 7.0 CGPA</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/Premanand-aiml"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/premanand-gawali"
              target="_blank"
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
