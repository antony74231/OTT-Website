import React from "react";
import "../App.css";
import photo from '../assets/photoscoll.jpg'



const BlurBackground = () => {
  return (
    <div className="container">
      <div className="bg-image">
        <img src= {photo} alt="coll" width={'206%'} />
      </div>
      <div className="bg-text">
        <h1 id="AF">ASTRAFLIX</h1>
        <h3>Unlimited movies, TV shows and more</h3>
        <h4>Starts at ₹149. Cancel at any time.</h4>
      </div>
      <div className="mailid">
        <input id="mail" type="text" placeholder="Email id..." />
        <button id="mailbtn">GET STARTED</button>
        
      </div>
    </div>
  );
};

export default BlurBackground;
