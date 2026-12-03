import "./Header.css";

import {
  FiAward,
  FiBook,
  FiBookOpen,
  FiCalendar,
  FiCode,
  FiDroplet,
  FiMoon,
  FiSun,
  FiTrendingUp,
} from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";

import Feedback from "./Feedback";
import React, { useState } from "react";
import { ACCENTS, applyAccent, getAccent } from "../accent";

function Header({ theme, toggleTheme }) {
  const location = useLocation();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [accent, setAccent] = useState(getAccent);

  const navItems = [
    { path: "/", label: "Dashboard", icon: <FiTrendingUp /> },
    // { path: "/problems", label: "All Problems", icon: <FiCode /> },
    { path: "/sdesheet", label: "SDE Sheet", icon: <FiBook /> },
    // { path: "/contests", label: "Contests", icon: <FiAward /> },
    // { path: "/daily", label: "Company Problems", icon: <FiCalendar /> },
    { path: "/blogs", label: "Blogs", icon: <FiBookOpen /> },
  ];

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          <FiCode className="logo-icon" />
          <span className="logo-text">SLP.dev</span>
        </Link>

        <nav className="nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? "active" : ""}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Feedback />
          <div className="accent-picker">
            <button
              className="theme-toggle"
              onClick={() => setPickerOpen((v) => !v)}
              aria-label="Choose accent colour"
              aria-expanded={pickerOpen}
            >
              <FiDroplet />
            </button>
            {pickerOpen && (
              <div className="accent-menu">
                {Object.entries(ACCENTS).map(([name, a]) => (
                  <button
                    key={name}
                    className={`accent-swatch ${accent === name ? "active" : ""}`}
                    style={{ background: a.a1 }}
                    aria-label={name}
                    aria-pressed={accent === name}
                    title={name}
                    onClick={() => {
                      applyAccent(name);
                      setAccent(name);
                      setPickerOpen(false);
                    }}
                  />
                ))}
              </div>
            )}
          </div>
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "light" ? <FiMoon /> : <FiSun />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
