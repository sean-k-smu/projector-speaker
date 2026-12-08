/**
 * @authors
 * Ornella Ingrid Uwayo (A00466302)
 * Princewill Ilomechine (A00478406)
 */

import React from 'react';
import Navigation from './Navigation';
import { useKidsMode } from '../context/KidsModeContext';
import '../KidsMode.css';


/**
 * Shared layout for the application.
 * Displays the navigation bar and background wrapper
 * around the current page content.
 */
function Layout({ dark, toggleDarkMode, children }) {
  const { kidsMode } = useKidsMode();
  return (
    <div className={`bg-yellow-100 dark:bg-blue-900 min-h-screen ${kidsMode ? 'kids-mode' : ''}`}>
      <Navigation
        toggleDarkMode={toggleDarkMode}
        dark={dark}
      />


      {children}
    </div>
  );
};


export default Layout;