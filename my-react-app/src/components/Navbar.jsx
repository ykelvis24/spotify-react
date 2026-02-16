import React from "react";
import "./Navbar.css";
import { FaHome, FaSearch, FaBell, FaUserFriends, } from "react-icons/fa";
import { FaCircleArrowDown } from "react-icons/fa6";
import logo from "../assets/spotify.png";
import { FiFolder } from "react-icons/fi";

function Navbar() {
  const username = "Elvis";

  return (
    <div className="navbar">
      <div className="navLeft">
        <img src={logo} alt="Spotify Logo" className="navLogo" />
        
      </div>

      <div className="navCenter">
        <div className="homeCircle"><FaHome className="navIcon1" title="Home" /></div>
        <div className="searchBar">
          <FaSearch className="searchIcon" />
          <input type="text" placeholder="What do you want to play?" />
          <div className="divider"></div>
          <FiFolder className="browseIcon" title="Browse" />
        </div>
      </div>

      <div className="navRight">
        <div className="installApp">
            <FaCircleArrowDown className="installIcon" />
            <a href="#" className="installLink">Install App</a>
        </div>
        <FaBell className="navIcon" title="What’s New" />
        <FaUserFriends className="navIcon" title="Friend Activity" />
        <div className="userInitial">{username.charAt(0).toUpperCase()}</div>
      </div>
    </div>
  );
}

export default Navbar;
