import "./Skill.css";
import html from "../assets/img1.png";
import css from "../assets/img2.png";
import js from "../assets/img3.png";
import boot from "../assets/img4.png";
import react from "../assets/img5.png";
const Skillcard = () => {
  return (
    <>
      <div className="swiper-container">
        <div className="swiper">
          <div className="swipe-wrapper">
            <div className="slide-content">
              <img src={html} alt="" />
              <p>HTML</p>
            </div>
          </div>
          <div className="swipe-wrapper">
            <div className="slide-content">
              <img src={css} alt="" />
              <p>CSS</p>
            </div>
          </div>
          <div className="swipe-wrapper">
            <div className="slide-content">
              <img src={js} alt="" />
              <p>BOOTSTRAP</p>
            </div>
          </div>

          <div className="swipe-wrapper">
            <div className="slide-content">
              <img src={boot} alt="" />
              <p>JAVASCRIPT</p>
            </div>
          </div>
          <div className="swipe-wrapper">
            <div className="slide-content">
              <img src={react} alt="" />
              <p>REACT JS</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Skillcard;
