import React, { useState } from "react";
import Slide from "./Slide";
import Cards from "./Cards";
import avatarimg  from "../assets/avatar_pose.jpeg";

import "./Home.css"
function Home(){
  const movie=
  {
    title: "Avatar",
    image: avatarimg,
    desc: "Avatar is a sci-fi movie based on Pandora planet.Avatar is a science fiction movie"
  }
 

  return (
<div>
    <h2 className="trend">Trending Movie</h2>
    <div style={{ display: "flex",flexDirection:"column",alignItems:"flexstart",gap:"20px"  }}>
        <Slide/>
       
         <Cards movie={movie}/>
       
     
    </div>
    </div>
  );
}
   
            
            
        
export default Home