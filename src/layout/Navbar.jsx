import React, { useState, useEffect, useRef } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [bgStyle, setBgStyle] = useState({ left: 0, width: 0 });

  const navRef = useRef(null);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);

      if (!mobile) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!navRef.current || isMobile) return;

    const activeLink = navRef.current.querySelector(
      ".nav-links.desktop .active"
    );

    if (activeLink) {
      const rect = activeLink.getBoundingClientRect();
      const navRect = navRef.current.getBoundingClientRect();

      setBgStyle({
        left: rect.left - navRect.left,
        width: rect.width,
      });
    }
  }, [location, isMobile]);

  return (
    <nav className="navbar" ref={navRef}>
      <NavLink className="logo link" to="/">
        LC-HELPER
      </NavLink>

      <ul className="nav-links desktop">
        <li>
          <NavLink to="/studentsapp">Students App</NavLink>
        </li>

        <li>
          <NavLink to="/price">Narxlar</NavLink>
        </li>

        <li>
          <NavLink to="/contact">Biz bilan bog'lanish</NavLink>
        </li>
      </ul>

      <div className="menu-icon" onClick={toggleMenu}>
        {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </div>

      {isMobile && isOpen && (
        <ul className="nav-links mobile">
          <li>
            <NavLink to="/studentsapp">Students App</NavLink>
          </li>

          <li>
            <NavLink to="/price">Narxlar</NavLink>
          </li>

          <li>
            <NavLink to="/contact">Biz bilan bog'lanish</NavLink>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
