import React from "react"; 
import "./ProfileCard1.css"; 
import myImg from "./my imag.jpeg";   //  IMPORT IMAGE 
 
function ProfileCard() { 
  return ( 
    <div className="card"> 
 
      {/* Profile Image */} 
      <img 
        src={myImg}   //  USE IMPORTED IMAGE 
        alt="Profile" 
        className="profile-img" 
      /> 
 
      <h2>Madhura Powar</h2> 
      <h4>Software Developer</h4> 
 
      <p> 
        Passionate developer who enjoys building modern web applications. 
      </p> 
 
      <button className="follow-btn">Follow</button> 
    </div> 
  ); 
} 
 
export default ProfileCard;