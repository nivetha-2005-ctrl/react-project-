import React from "react";
import Navbar from "../Components/Navbar";
import Heroimg2 from "../Components/Heroimg2";
import Skillcard from "../Components/Skillcard";
import Footer from "../Components/Footer";
const Project = () => {
  return (
    <>
      <div>
        <Navbar />
        <Heroimg2  heading="PROJECTS" text="some of my most recent works"/>
        <Skillcard/>
        <Footer />
      </div>
    </>
  );
};
export default Project;