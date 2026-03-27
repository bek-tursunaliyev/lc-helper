import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} Learning Center. All rights reserved.</p>
        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/subjects">Subjects</a>
          <a href="/groups">Groups</a>
          <a href="/teachers">Teachers</a>
          <a href="/students">Students</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;