import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import GuideAndClassroom from "./pages/GuideAndClassroom"; 
import About from "./pages/About";
import Practice from "./pages/Practice";
import Practice2 from "./pages/Practice2";
import Team from "./pages/Team"; 
import FaqAbout from "./pages/FaqAbout";
import Objectives from "./pages/Objectives";
import Beginner from "./pages/Beginner";
import FreeFly from "./pages/FreeFly";
import Intermediate from "./pages/intermediate"; 
import Pro from "./pages/pro";
import Classroom1 from "./pages/Classroom1";
import BeginnerMission from "./pages/BeginnerMission";
import MissionSquare from "./pages/MissionSquare";
import MissionTriangle from "./pages/MissionTriangle";
import IntermediateMission from "./pages/IntermediateMission";
import MissionTrapezoid from "./pages/MissionTrapezoid";
import MissionZigzag from "./pages/MissionZigzag";
import MissionCross from "./pages/MissionCross";
import MissionCircle from "./pages/MissionCircle";
import ProMission from "./pages/ProMission";
import MissionStar from "./pages/MissionStar";
import MissionKite from "./pages/MissionKite";

import "./App.css"; 

export default function App() { 
  return (
    <>
      <Navbar />
      <div className="with-navbar-padding">
        <Routes>  
          <Route path="/" element={<Home />} />
          <Route path="/GuideAndClassroom" element={<GuideAndClassroom />} />
          <Route path="/About" element={<About />} />
          <Route path="/practice" element={<Practice />} /> 
          <Route path="/practice2" element={<Practice2 />} />
          <Route path="/Team" element={<Team />} /> 
          <Route path="/Features" element={<FaqAbout />} />
          <Route path="/Objectives" element={<Objectives />} /> 
          <Route path="/beginner" element={<Beginner />} />
          <Route path="/free-fly" element={<FreeFly />} />
          <Route path="/intermediate" element={<Intermediate />} /> 
          <Route path="/classroom1" element={<Classroom1 />} />
          <Route path="/pro" element={<Pro />} />
          <Route path="/beginner-mission" element={<BeginnerMission />} />
          <Route path="/mission-square" element={<MissionSquare />} /> 
          <Route path="/mission-triangle" element={<MissionTriangle />} />
          <Route path="/intermediate-mission" element={<IntermediateMission />} />
          <Route path="/mission-trapezoid" element={<MissionTrapezoid />} />
          <Route path="/mission-zigzag" element={<MissionZigzag />} />
          <Route path="/mission-cross" element={<MissionCross />} />
          <Route path="/mission-circle" element={<MissionCircle />} />
          <Route path="/pro-mission" element={<ProMission />} />
          <Route path="/mission-star" element={<MissionStar />} />
          <Route path="/mission-kite" element={<MissionKite />} />
        </Routes>
      </div>
    </>
  );
}
