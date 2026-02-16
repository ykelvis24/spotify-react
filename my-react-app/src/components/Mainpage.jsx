import React from "react";
import "./MainPage.css";
import Navbar from "./Navbar";
import SidebarLeft from "./SidebarLeft";
import SidebarRight from "./SidebarRight";
import MainContent from "./MainContent";

function MainPage() {
  return (
    <div className="mainPage">
        <Navbar />
        <div className="mainBody">
            <SidebarLeft />
            <MainContent />
            <SidebarRight />
        </div>
    </div>
  );
}

export default MainPage;