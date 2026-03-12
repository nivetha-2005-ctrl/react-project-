import "./About.css";
import me from "../assets/me1.png";
const Aboutcontent = () => {
  return (
    <>
      <div className="about">
        <div className="left">
          <div className="img-container">
            <img src={me} alt="" />
          </div>
        </div>
        <div className="about-me">
          <div className="right">
            <h1>About Me</h1>
            <p>
              I am a passionate Front-End Developer with strong knowledge of
              HTML, CSS, JavaScript, and React.js. I enjoy creating responsive
              and user-friendly websites that provide a great user experience. I
              focus on writing clean and efficient code to build modern web
              applications.
            </p>
              <a
              href="http://localhost:5173/contact"
              target="_blank"
              class="github-btn"
            >
            <button>Contact me</button>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
export default Aboutcontent;