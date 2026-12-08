// Author: Princewill Ilomechine (A00478406), OpenAI ChatGPT
/**
 * @file KidsHomepage.jsx
 * @description Child-friendly homepage for Woodland Explorer mode.
 */

import React from "react";
import { useNavigate } from "react-router-dom";
import { IoVolumeHigh } from "react-icons/io5";
import dayBackground from "../assets/kids/kids-forest-day.webp";
import nightBackground from "../assets/kids/kids-forest-night.webp";
import tts from "../assets/tts";

const KidsHomepage = ({ dark }) => {
  const navigate = useNavigate();

  const handleTextToSpeech = () => {
    const text = `
      Welcome, Young Explorers!
      Discover amazing trees, meet woodland animals,
      and learn how to protect our planet.

      Choose your adventure.

      Discover Our Forest.
      Discover the secrets of our woodland,
      and learn why protecting nature is so important.

      Amazing Wildlife.
      Discover the animals and plants of the forest.

      Adventure Map.
      Find exciting places to explore.

      Forest Photos.
      See beautiful pictures of nature.

      Fun Forest Facts.
      Over 500 acres of protected land.
      Over 200 wildlife species.
      Over 10,000 visitors every year.

      Be a Forest Hero!
      Stay on the trails, protect plants and animals,
      and always take your litter home.
    `;

    if (tts.isSpeaking()) {
      tts.stop();
    } else {
      tts.speak(text);
    }
  };

  const adventures = [
    {
      icon: "🌳",
      title: "Discover Our Forest",
      description: "Discover the secrets of our woodland and learn why protecting nature is so important!",
      path: "/about",
      color: "bg-green-100 dark:bg-green-900"
    },
    {
      icon: "🦉",
      title: "Amazing Wildlife",
      description: "Discover the animals and plants of the forest!",
      path: "/ecosystem",
      color: "bg-yellow-100 dark:bg-yellow-900"
    },
    {
      icon: "🗺️",
      title: "Adventure Map",
      description: "Find exciting places to explore!",
      path: "/sitemap",
      color: "bg-blue-100 dark:bg-blue-900"
    },
    {
      icon: "📸",
      title: "Forest Photos",
      description: "See beautiful pictures of nature!",
      path: "/gallery",
      color: "bg-purple-100 dark:bg-purple-900"
    }
  ];

  return (
    <div className="min-h-screen bg-green-50 dark:bg-gray-900 text-green-900 dark:text-yellow-100">

      {/* Welcome Section */}
      <header
        data-cy="kids-header"
        className="relative bg-cover bg-center text-white text-center py-24 md:py-32 px-6"

        style={{
              backgroundImage: `linear-gradient(
                    to bottom,
              rgba(0, 0, 0, ${dark ? 0.1 : 0.15}),
              rgba(0, 0, 0, ${dark ? 0.25 : 0.3})
            ), url(${dark ? nightBackground : dayBackground})`
        }}

      >

        <h1 className="kids-welcome-title text-4xl md:text-6xl font-bold mb-6">
          Welcome, Young Explorers!
        </h1>

        <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8">
          Discover amazing trees, meet woodland animals,
          and learn how to protect our planet!
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() =>
              document.getElementById("adventures")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="bg-yellow-400 hover:bg-yellow-300 text-green-900 px-8 py-4 rounded-full font-bold shadow-lg"
          >
            Start Exploring!
          </button>

          <button
            onClick={handleTextToSpeech}
            className="flex items-center gap-3 bg-white text-green-900 hover:bg-green-100 px-6 py-4 rounded-full shadow-lg"
          >
            <IoVolumeHigh className="text-2xl" />
            Listen
          </button>
        </div>
      </header>

      {/* Adventure Cards */}
      <section
        id="adventures"
        data-cy="kids-adventures"
        className="py-16 px-6"
      >
        <h2 className="text-3xl md:text-4xl text-center font-bold mb-4">
          Choose Your Adventure
        </h2>

        <p className="text-center mb-10">
          What would you like to discover today?
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {adventures.map((adventure) => (
            <button
              key={adventure.title}
              onClick={() => navigate(adventure.path)}
              className={`${adventure.color} p-6 rounded-3xl shadow-md hover:shadow-xl transition text-center flex flex-col items-center`}
            >
              <span className="text-6xl mb-5" aria-hidden="true">
                {adventure.icon}
              </span>

              <h3 className="text-2xl font-bold mb-3">
                {adventure.title}
              </h3>

              <p className="mb-5">
                {adventure.description}
              </p>

              <span className="mt-auto bg-green-700 text-white px-5 py-2 rounded-full">
                Explore →
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Fun Facts Section */}
      <section
        data-cy="kids-facts"
        className="bg-green-200 dark:bg-green-950 py-14 px-6"
      >
        <h2 className="text-3xl md:text-4xl text-center font-bold mb-10">
          🌿 Fun Forest Facts
        </h2>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">

          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-md">
            <div className="text-5xl mb-4">🌲</div>
            <h3 className="text-4xl font-bold">500+</h3>
            <p>Acres of protected land!</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-md">
            <div className="text-5xl mb-4">🐿️</div>
            <h3 className="text-4xl font-bold">200+</h3>
            <p>Different wildlife species!</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-md">
            <div className="text-5xl mb-4">🥾</div>
            <h3 className="text-4xl font-bold">10,000+</h3>
            <p>Visitors every year!</p>
          </div>

        </div>
      </section>

      {/* Forest Hero Section */}
      <section className="py-14 px-6">
        <div className="max-w-4xl mx-auto bg-yellow-100 dark:bg-gray-800 rounded-3xl p-8 text-center shadow-md">

          <div className="text-6xl mb-4">💚</div>

          <h2 className="text-3xl font-bold mb-4">
            Be a Forest Hero!
          </h2>

          <p className="mb-6">
            Everyone can help protect nature.
            Here are three simple things you can do!
          </p>

          <div className="grid md:grid-cols-3 gap-6">

            <div>
              <div className="text-4xl mb-3">🥾</div>
              <p>Stay on the trails.</p>
            </div>

            <div>
              <div className="text-4xl mb-3">🌱</div>
              <p>Protect plants and animals.</p>
            </div>

            <div>
              <div className="text-4xl mb-3">♻️</div>
              <p>Take your litter home.</p>
            </div>

          </div>

          <button
            onClick={() => navigate("/about")}
            className="mt-8 bg-green-700 hover:bg-green-600 text-white px-8 py-3 rounded-full"
          >
            Learn More About Our Forest
          </button>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-white py-8 px-6 text-center">
        <p>🌳 Discover. Explore. Protect.</p>
        <p className="text-sm mt-3">
          © {new Date().getFullYear()} Woodland Conservation Area.
          All Rights Reserved.
        </p>
      </footer>

    </div>
  );
};

export default KidsHomepage;
