/**
 * @file Navigation.jsx
 * @authors
 *  Marko Ostrovitsa (A00448932),
 *  Sam Oystreck (A00478278),
 *  Daniel Johnston (A00450815),
 *  ChatGPT
 *  Princewill Ilomechine
 * @description React navigation bar component that supports both desktop and mobile layouts,
 * includes dark mode toggling, and provides responsive menu controls.
 */

import React, { useState } from 'react';
//import { Link } from 'react-router-dom'; // Importing link component for navigation
import { Link, NavLink, useLocation } from 'react-router-dom'; // Added by Ornella A00466302 Importing NavLink component for navigation with active link styling
import logo from '../assets/logo.png'; // Importing the logo image
import { IoMoon, IoSunny } from 'react-icons/io5'; // Importing icons for the dark mode toggle
import { useKidsMode } from '../context/KidsModeContext';
import KidsNavigation from './KidsNavigation';

/**
 * Navigation Component
 *
 * @param {Function} toggleDarkMode - Callback function that toggles the app's dark mode state.
 * @param {boolean} dark - Boolean representing the current dark mode status (true = dark mode enabled).
 */
const Navigation = ({ toggleDarkMode, dark }) => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false); // State to manage the navigation menu
  const { kidsMode, toggleKidsMode } = useKidsMode();

  /**
   * Toggles the state of the mobile navigation menu.
   *
   * @function
   * @returns {void}
   */
  const toggleNav = () => {
    setIsOpen(!isOpen);
  };
  // Display the child-friendly navigation
  if (kidsMode) {
   return (
    <KidsNavigation
      dark={dark}
      toggleDarkMode={toggleDarkMode}
    />
    );
  }

  return (
    <div>
      {/* Main navigation bar */}
      <div className={`flex items-center justify-between ${dark ? 'bg-darkBrown' : 'bg-lightBrown'} text-black dark:text-yellow-100 h-16 p-4`}>
        <div className="flex items-center">
          {/* Logo section */}
          <img src={logo} alt="Logo" className="h-16 w-16 mr-2" />
        </div>
        {/* Navigation links for desktop view */}
        <div className="hidden md:flex items-center justify-center flex-1 space-x-4">
          {/*<Link to="/" className="py-2 px-4 hover:bg-yellow-400 hover:text-black rounded-lg">Homepage</Link> {/* Link to Homepage */}
          {/*<Link to="/about" className="py-2 px-4 hover:bg-yellow-400 hover:text-black rounded-lg">About</Link> {/* Link to About page */}
          {/*<Link to="/sitemap" className="py-2 px-4 hover:bg-yellow-400 hover:text-black rounded-lg">Site Map</Link> {/* Link to Site Map page */}
          {/*<Link to="/gallery" className="py-2 px-4 hover:bg-yellow-400 hover:text-black rounded-lg">Gallery</Link> {/* Link to Gallery page */}
          {/*<Link to="/ecosystem" className="py-2 px-4 hover:bg-yellow-400 hover:text-black rounded-lg">Ecosystem</Link> {/* Link to Ecosystem page */}
          {/*<Link to="/naturalburial" className="py-2 px-4 hover:bg-yellow-400 hover:text-black rounded-lg">Natural Burial</Link> {/* Link to Natural Burial page */}
          {/*<Link to="/ecommerce" className="py-2 px-4 hover:bg-yellow-400 hover:text-black rounded-lg">eCommerce</Link> {/* Link to eCommerce page */}
          {/*<Link to="/contact" className="py-2 px-4 hover:bg-yellow-400 hover:text-black rounded-lg">Contact</Link> {/* Link to Contact page */}

          <NavLink to="/" end // Added by Ornella Ingrid Uwayo A00466302 to make the link active when on the homepage
  className={({ isActive }) =>
    `py-2 px-4 rounded-lg ${
      isActive
        ? "bg-yellow-400 text-black"
        : "hover:bg-yellow-400 hover:text-black"
    }`
  }>
  Homepage
</NavLink>

<NavLink to="/about"
  className={({ isActive }) =>
    `py-2 px-4 rounded-lg ${
      isActive
        ? "bg-yellow-400 text-black"
        : "hover:bg-yellow-400 hover:text-black"
    }`
  }>
  About
</NavLink>

<NavLink to="/sitemap"
  className={({ isActive }) =>
    `py-2 px-4 rounded-lg ${
      isActive
        ? "bg-yellow-400 text-black"
        : "hover:bg-yellow-400 hover:text-black"
    }`
  }>
  Site Map
</NavLink>

<NavLink to="/gallery"
  className={({ isActive }) =>
    `py-2 px-4 rounded-lg ${
      isActive
        ? "bg-yellow-400 text-black"
        : "hover:bg-yellow-400 hover:text-black"
    }`
  }>
  Gallery
</NavLink>

<NavLink to="/ecosystem"
  className={({ isActive }) =>
    `py-2 px-4 rounded-lg ${
      isActive
        ? "bg-yellow-400 text-black"
        : "hover:bg-yellow-400 hover:text-black"
    }`
  }>
  Ecosystem
</NavLink>

<NavLink to="/naturalburial"
  className={({ isActive }) =>
    `py-2 px-4 rounded-lg ${
      isActive
        ? "bg-yellow-400 text-black"
        : "hover:bg-yellow-400 hover:text-black"
    }`
  }>
  Natural Burial
</NavLink>

<NavLink to="/ecommerce"
  className={({ isActive }) =>
    `py-2 px-4 rounded-lg ${
      isActive
        ? "bg-yellow-400 text-black"
        : "hover:bg-yellow-400 hover:text-black"
    }`
  }>
  eCommerce
</NavLink>

<NavLink to="/contact"
  className={({ isActive }) =>
    `py-2 px-4 rounded-lg ${
      isActive
        ? "bg-yellow-400 text-black"
        : "hover:bg-yellow-400 hover:text-black"
    }`
  }>
  Contact
</NavLink>
        </div>

          {/* Kids Mode and dark mode buttons for desktop view */}
       <div className="hidden md:flex items-center ml-4 gap-3">

         {/* Kids Mode button */}
          <button
           type="button"
           onClick={toggleKidsMode}
           aria-pressed={kidsMode}
           className={`px-3 py-2 rounded-full font-bold whitespace-nowrap ${
           kidsMode
        ? 'bg-yellow-400 text-black dark:bg-yellow-300 dark:text-black'
        : 'bg-green-700 text-white dark:bg-green-400 dark:text-green-950'
    }`}
  >
    {kidsMode ? 'Exit Kids Mode' : '🌱 Kids Mode'}
    </button>

    {/* Dark mode button */}
    <button onClick={toggleDarkMode} className="flex items-center justify-center w-12 h-12 bg-black dark:bg-blue-400 rounded-full text-2xl focus:outline-none">
    {dark ? <IoSunny className="text-yellow-500" /> : <IoMoon className="text-yellow-500" />}
    </button>

     </div>

        {/* Mobile menu toggle button */}
        <div className="flex items-center md:hidden">

       {/* Kids Mode button for mobile view */}
       <button
       type="button"
       onClick={toggleKidsMode}
       aria-pressed={kidsMode}
       className={`px-3 py-2 mr-3 rounded-full font-bold text-sm ${
       kidsMode
      ? 'bg-yellow-400 text-black dark:bg-yellow-300 dark:text-black'
      : 'bg-green-700 text-white dark:bg-green-400 dark:text-green-950'
  }`}
>
        {kidsMode ? 'Exit Kids Mode' : '🌱 Kids Mode'}
         </button>

          <button onClick={toggleDarkMode} className="flex items-center justify-center w-12 h-12 bg-black dark:bg-blue-400 rounded-full text-2xl focus:outline-none mr-4">
            {dark ? <IoSunny className="text-yellow-500" /> : <IoMoon className="text-yellow-500" />}
          </button>
          <button onClick={toggleNav} className="text-black dark:text-yellow-100 focus:outline-none z-20">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
            </svg>
          </button>
        </div>
      </div>
      {/* Mobile navigation menu */}
      <div className={`md:hidden absolute top-0 right-0 ${dark ? 'bg-darkerBlue' : 'bg-darkBrown'} bg-opacity-50 backdrop-blur-md text-white w-64 h-screen p-4 z-10 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <nav className="flex flex-col items-center mt-16 text-lg">
          {/*<Link to="/" className="py-2 dark:text-yellow-100 hover:bg-yellow-400 hover:text-black w-full text-center rounded-lg hover:rounded-xl">Homepage</Link> {/* Link to Homepage */}
          {/*<Link to="/about" className="py-2 dark:text-yellow-100 hover:bg-yellow-400 hover:text-black w-full text-center rounded-lg hover:rounded-xl">About</Link> {/* Link to About page */}
          {/*<Link to="/sitemap" className="py-2 dark:text-yellow-100 hover:bg-yellow-400 hover:text-black w-full text-center rounded-lg hover:rounded-xl">Site Map</Link> {/* Link to Site Map page */}
          {/*<Link to="/gallery" className="py-2 dark:text-yellow-100 hover:bg-yellow-400 hover:text-black w-full text-center rounded-lg hover:rounded-xl">Gallery</Link> {/* Link to Gallery page */}
          {/*<Link to="/ecosystem" className="py-2 dark:text-yellow-100 hover:bg-yellow-400 hover:text-black w-full text-center rounded-lg hover:rounded-xl">Ecosystem</Link> {/* Link to Ecosystem page */}
          {/*<Link to="/naturalburial" className="py-2 dark:text-yellow-100 hover:bg-yellow-400 hover:text-black w-full text-center rounded-lg hover:rounded-xl">Natural Burial</Link> {/* Link to Natural Burial page */}
          {/*<Link to="/ecommerce" className="py-2 dark:text-yellow-100 hover:bg-yellow-400 hover:text-black w-full text-center rounded-lg hover:rounded-xl">eCommerce</Link> {/* Link to eCommerce page */}
          {/*<Link to="/contact" className="py-2 dark:text-yellow-100 hover:bg-yellow-400 hover:text-black w-full text-center rounded-lg hover:rounded-xl">Contact</Link> {/* Link to Contact page */}
          <nav className="flex flex-col items-center mt-16 text-lg">
    <Link to="/" className={`py-2 px-4 w-full text-center rounded-lg ${
        location.pathname === "/" ? "bg-yellow-400 text-black" : "dark:text-yellow-100 hover:bg-yellow-400 hover:text-black"
    }`}>Homepage</Link>

    <Link to="/about" className={`py-2 px-4 w-full text-center rounded-lg ${
        location.pathname === "/about" ? "bg-yellow-400 text-black" : "dark:text-yellow-100 hover:bg-yellow-400 hover:text-black"
    }`}>About</Link>

    <Link to="/sitemap" className={`py-2 px-4 w-full text-center rounded-lg ${
        location.pathname === "/sitemap" ? "bg-yellow-400 text-black" : "dark:text-yellow-100 hover:bg-yellow-400 hover:text-black"
    }`}>Site Map</Link>

    <Link to="/gallery" className={`py-2 px-4 w-full text-center rounded-lg ${
        location.pathname === "/gallery" ? "bg-yellow-400 text-black" : "dark:text-yellow-100 hover:bg-yellow-400 hover:text-black"
    }`}>Gallery</Link>

    <Link to="/ecosystem" className={`py-2 px-4 w-full text-center rounded-lg ${
        location.pathname === "/ecosystem" ? "bg-yellow-400 text-black" : "dark:text-yellow-100 hover:bg-yellow-400 hover:text-black"
    }`}>Ecosystem</Link>

    <Link to="/naturalburial" className={`py-2 px-4 w-full text-center rounded-lg ${
        location.pathname === "/naturalburial" ? "bg-yellow-400 text-black" : "dark:text-yellow-100 hover:bg-yellow-400 hover:text-black"
    }`}>Natural Burial</Link>

    <Link to="/ecommerce" className={`py-2 px-4 w-full text-center rounded-lg ${
        location.pathname === "/ecommerce" ? "bg-yellow-400 text-black" : "dark:text-yellow-100 hover:bg-yellow-400 hover:text-black"
    }`}>eCommerce</Link>

    <Link to="/contact" className={`py-2 px-4 w-full text-center rounded-lg ${
        location.pathname === "/contact" ? "bg-yellow-400 text-black" : "dark:text-yellow-100 hover:bg-yellow-400 hover:text-black"
    }`}>Contact</Link>
</nav>
        </nav>
      </div>
    </div>
  );
};

export default Navigation;
