import React from "react";
import Navbar from "../Components/Navbar";
import Heroimg2 from "../Components/Heroimg2";
import Form from "../Components/Form";
import Footer from "../Components/Footer";
const Contact = () => {
  return (
    <>
      <div>
        <Navbar />
        <Heroimg2 heading="CONTACT" text="Let's have a chat"/>
        <Form/>
        <Footer />
      </div>
    </>
  );
};
export default Contact;