import React from "react";
import movielogo from "../assets/movielogo.png"
import profile from "../assets/profile.png"
import { Link } from "react-router-dom";
import { IoMdNotifications } from "react-icons/io"; 
import { GoDotFill } from "react-icons/go";
import "./Navbar.css"
function Navbar() {
    return (
    

            <nav className="navbar">
                                {/* 1. navbar */}
                                <div className="navleft">
                                        <div className="navlogo">
                                                <img src={movielogo} alt="movielogo" height={50} width={50} />
                                        </div>
                                </div>


            <ul className="navlink">
                <li> <Link to="/">Home</Link></li>
                <li>  <Link to="/Movie">Movie</Link></li>
                <li>   <Link to="/About">About</Link> </li>
                <li> <Link to="/Contact">Contact</Link></li>
            </ul>
        <div className="navright">
                                        <div className="note">
                                                <IoMdNotifications size={25} />
                                        </div>
                                        <div className="dot">
                                                <GoDotFill />

                                        </div>
                                        <img src={profile} alt="profile" height={25} width={25} />
                                </div>
                        </nav>
    )
}
export default Navbar