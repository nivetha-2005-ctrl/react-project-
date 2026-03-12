import "./Heroimg.css";
const Heroimg = () => {
  return (
    <>
      <div className="hero">
        <div className="mask">
          <div className="content">
            <h1>I' m NIVETHA</h1>
            <h2>FRONT END DEVELOPER</h2>

            <a
              href="http://localhost:5173/project"
              target="_blank"
              class="github-btn"
            >
              <button>Project</button>
            </a>
            <a
              href="http://localhost:5173/contact"
              target="_blank"
              class="github-btn"
            >
              <button className="btn2">Contact</button>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
export default Heroimg;
