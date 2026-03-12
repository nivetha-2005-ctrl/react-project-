import "./Footer.css"
import {FaHome,FaPhone,FaMailBulk,FaFacebook,FaLinkedin,FaTwitter} from "react-icons/fa"
const Footer = () => {
  return (
    <>
      <div className="footer">
        <div className="footer-container">
          <div className="left">
            <div className="location">
              <FaHome
                size={20}
                style={{ color: "#fff", marginRight: "2rem" }}
              />
              <div>
                <p>Gandhinagar,Gopalpatti</p>
                <p>Dindigul.</p>
              </div>
            </div>
            <div className="phone">
              <h4>  <FaPhone
                size={20}
                style={{ color: "#fff", marginRight: "2rem" }}
              />
       98426 77634</h4>
            </div>
             <div className="email">
              <h4>  <FaMailBulk
                size={20}
                style={{ color: "#fff", marginRight: "2rem" }}
              />
      nivipaju@gmail.com</h4>
            </div>
          </div>
          <div className="right">
            <h4>
                About Me
            </h4>
            <p>I enjoy designing clean, attractive interfaces and turning ideas into interactive websites. I am always eager to learn new technologies and improve my skills in web development.

My goal is to build high-quality websites that provide great user experiences across all devices.</p>
         <div className="social">
            <FaFacebook
                size={20}
                style={{ color: "#fff", marginRight: "1rem" }}
              />
               <FaTwitter
                size={20}
                style={{ color: "#fff", marginRight: "1rem" }}
              />
               <FaLinkedin
                size={20}
                style={{ color: "#fff", marginRight: "1rem" }}
              />
         </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Footer;