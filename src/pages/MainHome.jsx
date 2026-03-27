// src/pages/MainHome.jsx
import React, { useState } from "react";
import "./mainhome.css";
import { Link } from "react-router-dom";

const MainHome = () => {
  const [style, setStyle] = useState({});

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left; // sichqoncha X rasm ichida
    const y = e.clientY - rect.top; // sichqoncha Y rasm ichida

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * 10; // max 10 deg
    const rotateY = ((x - centerX) / centerX) * 10;

    setStyle({
      transform: `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`,
      transition: "transform 0.1s",
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: "rotateX(0deg) rotateY(0deg) scale(1)",
      transition: "transform 0.5s",
    });
  };

  return (
    <div className="container">
      <div className="main">
        <div className="welcoming">
          <h1>
            <span>LC-HELPER</span> platformasiga xush kelibsiz!
          </h1>
          <p>Markazingizni bizning platforma orqali analiz qiling!</p>
          <Link to={"/price"} className="link hero-btn">
            Beepul sinab ko'rish
          </Link>
          <div className="hero-objects">
            <span> Mamnun bo‘lishingiz kafolatlangan!</span>
            <span>|</span>
            <span>Istalgan vaqtda bekor qilish</span>
            <span>|</span>
            <span>Qo'llab-qo'ltiqlash xizmati</span>
          </div>
        </div>

        <div
          style={{
            perspective: "1000px",
            display: "inline-block",
          }}
        >
          <img
            src="https://picsum.photos/400"
            alt=""
            style={{ width: "400px", height: "400px", ...style }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          />
        </div>
      </div>

      {/* student app */}

      
    </div>
  );
};

export default MainHome;
