import { Routes, Route } from "react-router-dom";
import Home from "./Router/Home";
import About from "./Router/About";
import Project from "./Router/Project";
import Skill from "./Router/Skill";
import Contact from "./Router/Contact";
function App() {
  return (
    <>
   
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/About" element={<About />}></Route>
          <Route path="/project" element={<Project />}></Route>
          <Route path="/skill" element={<Skill />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
        </Routes>
    </>
  );
}
export default App