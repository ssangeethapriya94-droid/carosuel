import React from "react";
import { useState } from "react";
import { FaThumbsUp, FaComment, FaBookmark, FaShareAlt } from "react-icons/fa";
import "./Cards.css"

function Cards({ movie}) {

  const [showFull, setShowFull] = useState(false);

  return (
    
    <div> 
        <h2 className="pop">Popular Movies</h2> 
<div className="movie-card">
        

      {/* IMAGE */}
      <img src={movie.image} alt={movie.title} />

      {/* CONTENT */}
      <div className="content">
        

        <h2>{movie.title}</h2>
        <p className="category">Action / Drama / Sci-fi</p>

        {/* ICONS SECTION */}
        <div className="icons">
          <span><FaThumbsUp /> 123</span>
          <span><FaComment /> 5</span>
        </div>

        <h4>SUMMARY</h4>

        <p className={showFull ? "summary full" : "summary"}>
          {movie.desc}
        </p>

        <span 
          className="read-more"
          onClick={() => setShowFull(!showFull)}
        >
          {showFull ? "Show Less" : "... Read More"}
        </span>

        {/* ACTION BUTTONS */}
        <div className="actions">
          <button className="btn">▶ Watch Trailer</button>

          <FaBookmark className="icon" />
          <FaShareAlt className="icon" />
        </div>

      </div>
    </div>
    </div>  
  );
} 

export default Cards