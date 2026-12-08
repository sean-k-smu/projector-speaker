// Author: Princewill Ilomechine (A00478406), OpenAI ChatGPT
/**
 * @file KidsNavigation.jsx
 * @description Child-friendly navigation for Woodland Explorer mode.
 */

import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { IoMoon, IoSunny, IoMenu, IoClose } from "react-icons/io5";
import logo from "../assets/logo.png";
import { useKidsMode } from "../context/KidsModeContext";

const KidsNavigation = ({ dark, toggleDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { toggleKidsMode } = useKidsMode();

  const links = [
    { path: "/", label: "Home", icon: "🏡" },
    { path: "/about", label: "Our Forest", icon: "🌳" },
    { path: "/sitemap", label: "Map", icon: "🗺️" },
    { path: "/gallery", label: "Photos", icon: "📸" },
    { path: "/ecosystem", label: "Wildlife", icon: "🦉" },
  ];

  return (
    <div
      data-cy="kids-navigation"
      className={`kids-navigation relative z-30 shadow-md ${
        dark
          ? "bg-blue-950 text-yellow-100"
          : "bg-green-200 text-green-900"
      }`}
    >

      {/* Main navigation header */}
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between px-4 py-3 gap-3">

        {/* Logo and website name */}
        <NavLink
          to="/"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-3"
        >
          <img
            src={logo}
            alt="Woodland Conservation Area"
            className="w-12 h-12 md:w-14 md:h-14"
          />

          <span className="hidden sm:block text-xl font-bold">
            Woodland Explorers
          </span>
        </NavLink>

        {/* Desktop navigation */}
        <nav
          aria-label="Woodland Explorer navigation"
          className="hidden xl:flex items-center justify-center gap-2"
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `kids-nav-link flex flex-col items-center
                px-3 py-2 rounded-2xl font-medium
                whitespace-nowrap ${
                  isActive
                    ? dark
                      ? "bg-blue-700 text-yellow-100"
                      : "bg-green-700 text-white"
                    : dark
                      ? "hover:bg-blue-800"
                      : "hover:bg-green-300"
                }`
              }
            >
              <span className="text-2xl" aria-hidden="true">
                {link.icon}
              </span>

              <span className="text-sm">
                {link.label}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Navigation controls */}
        <div className="flex items-center gap-2 md:gap-3">

          {/* Exit Kids Mode */}
          <button
            type="button"
            onClick={toggleKidsMode}
            aria-pressed={true}
            className="bg-yellow-400 hover:bg-yellow-300
            text-green-900 rounded-full px-3 py-3
            font-bold text-sm whitespace-nowrap shadow-sm"
          >
            Exit Kids Mode
          </button>

          {/* Dark mode toggle */}
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className={`flex items-center justify-center
              w-10 h-10 md:w-12 md:h-12 rounded-full text-2xl ${
                dark
                  ? "bg-blue-500 text-yellow-300"
                  : "bg-green-800 text-yellow-300"
              }`}
          >
            {dark ? <IoSunny /> : <IoMoon />}
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="xl:hidden text-3xl p-1"
          >
            {isOpen ? <IoClose /> : <IoMenu />}
          </button>

        </div>
      </div>

      {/* Mobile navigation menu */}
      {isOpen && (
        <nav
          aria-label="Mobile Woodland Explorer navigation"
          className={`xl:hidden grid grid-cols-2 sm:grid-cols-3
            gap-3 p-4 ${
              dark ? "bg-blue-950" : "bg-green-100"
            }`}
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `kids-nav-link flex flex-col items-center
                justify-center gap-2 p-4 rounded-2xl
                text-center font-bold shadow-sm ${
                  isActive
                    ? dark
                      ? "bg-blue-700 text-yellow-100"
                      : "bg-green-700 text-white"
                    : dark
                      ? "bg-blue-900 hover:bg-blue-800"
                      : "bg-white hover:bg-green-200"
                }`
              }
            >
              <span className="text-3xl" aria-hidden="true">
                {link.icon}
              </span>

              {link.label}
            </NavLink>
          ))}
        </nav>
      )}

    </div>
  );
};

export default KidsNavigation;
