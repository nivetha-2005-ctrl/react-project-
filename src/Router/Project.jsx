import React from "react";
import Navbar from "../Components/Navbar"
import Heroimg2 from "../Components/Heroimg2"
import Card from "../Components/Card"
import Footer from "../Components/Footer"
const Project = () => {
  return (
    <>
      <div>
        <Navbar />
        <Heroimg2  heading="PROJECTS" text="some of my most recent works"/>
        <Card/>
        <Footer />
      </div>
    </>
  );
};
export default Project;