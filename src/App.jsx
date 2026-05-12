import React from "react";
import {Routes,Route } from "react-router-dom";
import Home from "./component/Home";
import Movie from "./component/Movie";
import About from "./component/About";
import Contact from "./component/Contact";
import Navbar from "./component/Navbar";
import Slide from "./component/Slide";
 function App(){
  return(
<div>
  <Navbar/>
  {/* <Slide/> */}
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Movie" element={<Movie />} />
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
          </Routes>
          </div>
  </div>
  )

  }
export default App