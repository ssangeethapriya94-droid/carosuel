import React, { useEffect, useState } from "react";
import { BiSolidLeftArrow, BiSolidRightArrow } from "react-icons/bi"; 
import tourfamimg from "../assets/tourist_family.jpeg"
import dragonimg from "../assets/daragan.jpeg"
import idlikadaiimg from "../assets/idli_kadai.jpeg"

import "./Slide.css"
function Slide(){
    const images = [ tourfamimg, dragonimg, idlikadaiimg];
  const[index,setindex]=useState(0)
  useEffect(()=>{
    const timer=setTimeout(() => {
    setindex((index + 1) % images.length);
}, 3000);
return()=>clearTimeout(timer);

  },[index,images.length]);


  return (
    <div className="carousel-container">
        <div className="arrow">
<button className="arrleft" onClick={()=>setindex((index-1+images.length)%images.length)}>
  <BiSolidLeftArrow/>

</button>
      <img src={images[index]} alt="carousel" className="carousel-image" />
      <button className="arrrig" onClick={()=>setindex((index-1+images.length)%images.length)}>
        <BiSolidRightArrow/>
      </button>
      </div>

    </div>
    );
} 
export default Slide 