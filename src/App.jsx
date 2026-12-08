/**
 * @file App.jsx
 * @authors
 *  Marko Ostrovitsa (A00448932),
 *  Sam Oystreck (A00478278),
 *  Daniel Johnston (A00450815),
 *  Piper Barbour (A00473078)
 *  Danesh Elahi (A00479230)
 *  ChatGPT
 *  Princewill Ilomechine (A00478406)
 * @description Root React component responsible for rendering the full application,
 * handling global dark mode state, and defining all routing between pages.
 */

//import React, { useState } from 'react';
import React, { useState, useEffect } from 'react'; // By Ornella Ingrid Uwayo (A00466302) for dark mode state persistence
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
//import Navigation from './components/Navigation';
import Homepage from './components/Homepage';
import About from './components/About';
import SiteMap from './components/Sitemap';
import Gallery from './components/gallery';
import Ecosystem from './components/Ecosystem';
import NaturalBurial from './components/NaturalBurial';
import Ecommerce from "./components/Ecommerce";
import Checkout from './components/Checkout';
import Contact from './components/Contact';
import Admin from './components/Admin';
import Upload from './components/Upload';
import Edit from './components/Edit';
import TalkingTrees from './components/talkingTrees/TalkingTrees';
import TalkingTreePage from './components/talkingTrees/TalkingTreePage';
import Layout from './components/Layout';
import { KidsModeProvider } from './context/KidsModeContext';

/**
 * Main App component that initializes routing and manages dark mode state.
 *
 * @returns {JSX.Element} The rendered application.
 */
function App() {
  //const [dark, setDark] = useState(false); // Controls global dark mode
  const [dark, setDark] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
}); //by Ornella Ingrid Uwayo (A00466302) for dark mode state persistence

useEffect(() => {
    document.body.classList.toggle('dark', dark);
    localStorage.setItem('darkMode', dark);
}, [dark]); //by Ornella Ingrid Uwayo (A00466302) for dark mode state persistence

  /**
   * Toggles the application's dark mode theme.
   *
   * @function
   * @returns {void}
   */
  /** const darkModeHandler = () => {
    setDark(!dark);
    document.body.classList.toggle("dark");
  };*/
  const darkModeHandler = () => {
    setDark(!dark);
}; //by Ornella Ingrid Uwayo (A00466302) for dark mode state persistence

  return (
   <KidsModeProvider>
     <Router>
       <Layout dark={dark} toggleDarkMode={darkModeHandler}>
         <Routes>
          <Route path="/" element={<Homepage dark={dark} />} />
          <Route path="/about" element={<About dark={dark} />} />
          <Route path="/sitemap" element={<SiteMap dark={dark} />} />
          <Route path="/gallery" element={<Gallery dark={dark} />} />
          <Route path="/ecosystem" element={<Ecosystem dark={dark} />} />
          <Route path="/naturalburial" element={<NaturalBurial />} />
          <Route path="/ecommerce" element={<Ecommerce />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/edit" element={<Edit />} />
	  <Route path="/talking-trees" element={<TalkingTrees />} />
	  <Route path="/talking-trees/:treeId" element={<TalkingTreePage />} />
         </Routes>
       </Layout>
      </Router>
   </KidsModeProvider>
  );
}

export default App;
