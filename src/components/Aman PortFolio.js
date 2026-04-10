import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
    return (
        <div className="contact-section section-container" id="contact">
            <div className="contact-container">
                <h3>Contact</h3>
                <div className="contact-flex">
                    <div className="contact-box">
                        <h4>Email</h4>
                        <p>
                            <a href="mailto:amansingh@gmail.com" data-cursor="disable">
                                amansingh@gmail.com
                            </a>
                        </p>
                        <h4>Education</h4>
                        <p>B.Tech Computer Engineering</p>
                    </div>
                    <div className="contact-box">
                        <h4>Social</h4>
                        <a
                            href="https://github.com/amansingg386-glitch"
                            target="_blank"
                            data-cursor="disable"
                            className="contact-social"
                        >
                            Github <MdArrowOutward />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/aman-singh-279145328"
                            target="_blank"
                            data-cursor="disable"
                            className="contact-social"
                        >
                            Linkedin <MdArrowOutward />
                        </a>
                        <a
                            href="#"
                            target="_blank"
                            data-cursor="disable"
                            className="contact-social"
                        >
                            Twitter <MdArrowOutward />
                        </a>
                        <a
                            href=""
                            target="_blank"
                            data-cursor="disable"
                            className="contact-social"
                        >
                            Instagram <MdArrowOutward />
                        </a>
                    </div>
                    <div className="contact-box">
                        <h2>
                            Designed and Developed <br /> by <span>Aman Singh</span>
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
