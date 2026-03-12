import "./Card.css";
import card1 from "../assets/game.png";
import card2 from "../assets/grocery.png"
import card3 from "../assets/log.png";
const Card = () => {
  return (
    <>
      <div className="card-container">
        <div className="cards">
          <div className="card">
            <div className="img-container">
              <img src={card1} alt="" />
            </div>
            <h1>Gamingsite</h1>
            <a
              href="https://github.com/nivetha-2005-ctrl/Gaming-site.git"
              target="_blank"
              class="github-btn"
            >
              <button>GitHup</button>
            </a>
          </div>
          <div className="card">
            <div className="img-container">
              <img src={card2} alt="" />
            </div>
            <h1>Catalog-z</h1>
            <a
              href="https://github.com/nivetha-2005-ctrl/Catalog-Z.git"
              target="_blank"
              class="github-btn"
            >
              <button>GitHup</button>
            </a>
          </div>
          <div className="card">
            <div className="img-container">
              <img src={card3} alt="" />
            </div>
            <h1>Grocery-1</h1>
            <a
              href="https://github.com/nivetha-2005-ctrl/Grocery-1.git"
              target="_blank"
              class="github-btn"
            >
              <button>GitHup</button>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
export default Card;