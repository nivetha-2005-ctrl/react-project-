import React from "react";
import Navbar from "../Components/Navbar";
import Heroimg2 from "../Components/Heroimg2";
import Aboutcontent from "../Components/Aboutcontent"
import Footer from "../Components/Footer";
const About = () => {
  return (
    <>
      <div>
        <Navbar />
        <Heroimg2 heading="ABOUT" text=" I'm Friendly front End Developer" />
        <Aboutcontent />
        <Footer />
      </div>
    </>
  );
};
export default About;
