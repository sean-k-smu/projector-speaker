// Author: Princewill Ilomechine (A00478406), OpenAI ChatGPT
/**
 * @file KidsSitemap.jsx
 * @description Child-friendly interactive woodland map.
 */

import React, { useState, useEffect } from "react";

import {
  IoVolumeHigh,
  IoClose,
} from "react-icons/io5";

import woodlandMap from "../assets/kids/Map.webp";

import dayBackground from "../assets/kids/kids-forest-day.webp";
import nightBackground from "../assets/kids/kids-forest-night.webp";

import tts from "../assets/tts";
import wellIcon from "../assets/kids/landmarks/well.png";
import foundationIcon from "../assets/kids/landmarks/foundation.png";
import sittingAreaIcon from "../assets/kids/landmarks/sitting-area.png";
import yellowBirchIcon from "../assets/kids/landmarks/yellow-birch.png";
import labyrinthIcon from "../assets/kids/landmarks/labyrinth.png";
import wetlandsIcon from "../assets/kids/landmarks/wetlands.png";

const pointsOfInterest = [
  {
    id: 1,
    name: "Water Well",
    image: wellIcon,
    x: 18.7,
    y: 23.4,
    color: "bg-blue-100 dark:bg-blue-900",
    description:
      "Long ago, people collected water from this well. It helped families and their neighbours get the water they needed.",
  },
  {
    id: 2,
    name: "Foundation",
    image: foundationIcon,
    x: 36,
    y: 28,
    color: "bg-yellow-100 dark:bg-yellow-900",
    description:
      "Can you spot the old stones? A farming family once lived in a little cabin here. These stones help tell the story of their home.",
  },
  {
    id: 3,
    name: "Sitting Area",
    image: sittingAreaIcon,
    x: 29.2,
    y: 32,
    color: "bg-purple-100 dark:bg-purple-900",
    description:
      "Take a little break here. Listen to the wind, look at the trees and see what wonderful sounds you can hear.",
  },
  {
    id: 4,
    name: "Yellow Birch",
    image: yellowBirchIcon,
    x: 37.7,
    y: 40,
    color: "bg-orange-100 dark:bg-orange-900",
    description:
      "Look for the beautiful yellow birch trees! Their golden bark makes them special and easier to recognise.",
  },
  {
    id: 5,
    name: "The Labyrinth",
    image: labyrinthIcon,
    x: 45.5,
    y: 51,
    color: "bg-indigo-100 dark:bg-indigo-900",
    description:
      "Follow the winding path of the labyrinth. Take your time, enjoy nature and see if you can find your way to the centre!",
  },
  {
    id: 6,
    name: "Wetlands",
    image: wetlandsIcon,
    x: 65,
    y: 74,
    color: "bg-teal-100 dark:bg-teal-900",
    description:
      "Wetlands are special places where land and water meet. They provide homes for many amazing plants and animals.",
  },
];

const KidsSitemap = ({ dark }) => {
  const [selectedPoi, setSelectedPoi] = useState(null);
  const [visitedLocations, setVisitedLocations] = useState([]);

  // Stop narration when leaving the page
  useEffect(() => {
    return () => {
      if (tts.isSpeaking()) {
        tts.stop();
      }
    };
  }, []);

  const listenToIntroduction = () => {
  tts.toggleSpeak(
    "Welcome to your adventure map! " +
    "Tap any of the six landmarks to discover " +
    "something special about our woodland. " +
    "Can you discover them all? " +
    "Remember to explore with an adult."
  );
};

const selectLocation = (poi) => {
  if (tts.isSpeaking()) {
    tts.stop();
  }

  setSelectedPoi(poi);

  setVisitedLocations((previous) =>
    previous.includes(poi.id)
      ? previous
      : [...previous, poi.id]
  );
};

const closeLocation = () => {
  if (tts.isSpeaking()) {
    tts.stop();
  }

  setSelectedPoi(null);
};

const resetMap = () => {
  closeLocation();
  setVisitedLocations([]);
};

  return (
    <div
      data-cy="kids-sitemap"
      className="min-h-screen bg-green-50 dark:bg-gray-900
      text-green-900 dark:text-yellow-100"
    >

      {/* Hero Section */}
      <header
        className="bg-cover bg-center text-white
        text-center py-24 md:py-32 px-6"
        style={{
          backgroundImage: `linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0.25),
            rgba(0, 0, 0, 0.45)
          ), url(${dark ? nightBackground : dayBackground})`,
        }}
      >

        <h1 className="kids-welcome-title text-4xl
          md:text-6xl font-bold mb-6">
          Your Adventure Map!
        </h1>

        <p className="text-xl md:text-2xl
          max-w-3xl mx-auto mb-8">
          Every great explorer needs a map!
          Discover exciting places throughout our woodland.
        </p>

        <button
          type="button"
          onClick={listenToIntroduction}
          data-cy="kids-map-listen"
          className="inline-flex items-center gap-3
          bg-white text-green-900 hover:bg-green-100
          rounded-full px-6 py-4 shadow-lg font-bold"
        >
          <IoVolumeHigh className="text-2xl" />
          Listen to Your Adventure Guide
        </button>

      </header>

      {/* Map Instructions */}
      <section className="py-12 px-6">

        <h2 className="text-3xl md:text-4xl
          text-center font-bold mb-5">
          🗺️ Let's Explore!
        </h2>

        <p className="text-xl text-center mb-8">
          Here's how to use your adventure map.
        </p>

        <div className="max-w-5xl mx-auto grid
          grid-cols-1 sm:grid-cols-3 gap-5">

          <div className="bg-green-100 dark:bg-green-900
            rounded-3xl p-6 text-center shadow-md">

            <div className="text-5xl mb-4">👆</div>

            <h3 className="text-xl font-bold mb-2">
              Tap to Discover
            </h3>

            <p>Tap a landmark to learn about a place.</p>

          </div>

          <div className="bg-blue-100 dark:bg-blue-900
            rounded-3xl p-6 text-center shadow-md">

            <div className="text-5xl mb-4">🔊</div>

            <h3 className="text-xl font-bold mb-2">
              Listen and Learn
            </h3>

            <p>Listen to the story behind each landmark.</p>

          </div>

          <div className="bg-yellow-100 dark:bg-yellow-900
            rounded-3xl p-6 text-center shadow-md">

            <div className="text-5xl mb-4">🧭</div>

            <h3 className="text-xl font-bold mb-2">
              Discover Them All
            </h3>

            <p>Discover all six landmarks to complete your adventure.</p>

          </div>

        </div>

      </section>

      {/* Interactive Map */}
<section className="px-4 md:px-6 pb-14">

  <div className="max-w-6xl mx-auto
    bg-white dark:bg-gray-800 rounded-3xl
    overflow-hidden shadow-xl border-2
    border-green-200 dark:border-green-800">

    {/* Map Controls */}
    <div className="p-5 flex flex-wrap
      justify-between items-center gap-4">

      <h2 className="text-2xl font-bold">
        🌲 Woodland Adventure Map
      </h2>

      <button
        type="button"
        onClick={resetMap}
        data-cy="kids-map-reset"
        className="bg-green-700 hover:bg-green-600
        text-white rounded-full px-5 py-3"
      >
        Reset Adventure
      </button>

    </div>

    {/* Explorer Progress */}
    <div className="px-6 pb-6">

      <p className="text-center font-bold mb-3">
        ⭐ Landmarks Discovered: {visitedLocations.length}
        /{pointsOfInterest.length}
      </p>

      <div
        role="progressbar"
        aria-label="Landmarks discovered"
        aria-valuemin={0}
        aria-valuemax={pointsOfInterest.length}
        aria-valuenow={visitedLocations.length}
        className="w-full h-5 bg-gray-200
        dark:bg-gray-700 rounded-full overflow-hidden"
      >
        <div
          className="h-full bg-green-500 rounded-full
          motion-safe:transition-all motion-safe:duration-500"
          style={{
            width: `${
              (visitedLocations.length /
                pointsOfInterest.length) * 100
            }%`,
          }}
        />
      </div>

      {visitedLocations.length === pointsOfInterest.length && (
        <p className="text-center text-xl font-bold mt-4
          text-green-700 dark:text-green-300">
          🎉 Congratulations, Woodland Explorer!
          You discovered every landmark!
        </p>
      )}

    </div>

    {/* Illustrated Woodland Map */}
    <div
      data-cy="kids-interactive-map"
      className="relative w-full max-w-3xl mx-auto"
    >

      <img
        src={woodlandMap}
        alt="Illustrated map of the Woodland Conservation Area"
        className="block w-full h-auto"
      />

      {/* Clickable Landmarks */}
      {pointsOfInterest.map((poi) => (
        <button
          key={poi.id}
          type="button"
          aria-label={`Discover ${poi.name}`}
          aria-pressed={selectedPoi?.id === poi.id}
          title={poi.name}
          data-cy={`kids-map-marker-${poi.id}`}
          onClick={() => selectLocation(poi)}
          style={{
            left: `${poi.x}%`,
            top: `${poi.y}%`,
            width: poi.id === 6 ? "20%" : poi.id === 4 ? "12%" : "8%",
            height: poi.id === 6 ? "18%" : poi.id === 4 ? "12%" : "8%",
            transform: "translate(-50%, -50%)",
          }}
          className={`absolute z-10 min-w-8 min-h-8
            rounded-xl cursor-pointer bg-transparent border-2
            motion-safe:transition-all
            ${selectedPoi?.id === poi.id
              ? "border-orange-500 ring-4 ring-yellow-300"
              : visitedLocations.includes(poi.id)
              ? "border-green-600"
              : "border-transparent hover:border-yellow-400 hover:bg-yellow-200/20"
            }`}
        >
          {visitedLocations.includes(poi.id) && (
            <span className="absolute -top-2 -right-2
              bg-green-600 text-white rounded-full
              w-5 h-5 text-xs flex items-center justify-center">
              ✓
            </span>
          )}
        </button>
      ))}

    </div>

    <p className="text-center text-sm p-4">
      Tap a landmark to discover its story.
      This illustrated map is not intended for precise navigation.
    </p>

    {/* Selected Landmark Information */}
    {selectedPoi && (
      <div
        data-cy="kids-map-poi"
        className={`${selectedPoi.color}
          p-6 md:p-8 relative`}
      >

        <button
          type="button"
          onClick={closeLocation}
          aria-label="Close location information"
          className="absolute top-4 right-4
          bg-white text-green-900 rounded-full
          p-2 shadow-md"
        >
          <IoClose className="text-2xl" />
        </button>

        <div className="text-center">

          <img
                src={selectedPoi.image}
                alt={selectedPoi.name}
                className="w-28 h-28 md:w-36 md:h-36 object-contain mx-auto mb-4"
              />

          <h2 className="text-3xl font-bold mb-2">
            {selectedPoi.name}
          </h2>


          <p className="text-xl max-w-3xl
            mx-auto mb-6">
            {selectedPoi.description}
          </p>

          <button
            type="button"
            onClick={() =>
              tts.toggleSpeak(
                `${selectedPoi.name}. ` +
                selectedPoi.description
              )
            }
            className="inline-flex items-center gap-2
            bg-green-700 hover:bg-green-600
            text-white rounded-full px-6 py-3"
          >
            <IoVolumeHigh className="text-xl" />
            Listen to the Story
          </button>

        </div>

      </div>
    )}

  </div>

</section>
      {/* Adventure Destinations */}
      <section className="px-6 pb-14">

        <h2 className="text-3xl md:text-4xl
          text-center font-bold mb-4">
          Choose Your Adventure Spot!
        </h2>

        <p className="text-center text-xl mb-8">
          Which special place would you like to discover?
        </p>

        <div className="max-w-6xl mx-auto grid
          grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {pointsOfInterest.map((poi) => (
            <article
              key={poi.id}
              className={`${poi.color}
                rounded-3xl p-7 text-center shadow-md
                motion-safe:transition-transform
                motion-safe:hover:-translate-y-1`}
            >

              <img
                src={poi.image}
                alt={poi.name}
                className="w-24 h-24 md:w-32 md:h-32 object-contain mx-auto mb-5"
              />

              <h3 className="text-2xl font-bold mb-2">
                {poi.name}
              </h3>


              <p className="text-lg mb-6">
                {poi.description}
              </p>

              <button
                type="button"
                data-cy={`kids-map-destination-${poi.id}`}
                onClick={() => {
                  selectLocation(poi);

                  document
                    .querySelector(
                      '[data-cy="kids-interactive-map"]'
                    )
                    ?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                }}
                className="bg-green-700 hover:bg-green-600
                text-white rounded-full px-6 py-3
                font-bold shadow-md"
              >
                Find on the Map →
              </button>

            </article>
          ))}

        </div>

      </section>

      {/* Explorer Mission */}
      <section className="px-6 pb-14">

        <div className="max-w-4xl mx-auto
          bg-yellow-100 dark:bg-yellow-900
          rounded-3xl p-8 text-center shadow-md">

          <div className="text-6xl mb-4">🎒</div>

          <h2 className="text-3xl font-bold mb-4">
            Your Explorer Mission!
          </h2>

          <p className="text-xl">
            Can you find all six adventure spots on the map?
            See which ones you can discover during your next
            woodland visit with an adult!
          </p>

        </div>

      </section>

      {/* Safety Section */}
      <section className="bg-green-200 dark:bg-green-950
        py-14 px-6 text-center">

        <h2 className="text-3xl md:text-4xl
          font-bold mb-8">
          Explore Safely!
        </h2>

        <div className="max-w-5xl mx-auto grid
          grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white dark:bg-gray-800
            rounded-3xl p-6 shadow-md">

            <div className="text-5xl mb-4">🥾</div>

            <h3 className="text-xl font-bold mb-3">
              Stay on the Trails
            </h3>

            <p>
              Follow marked paths to protect nature
              and avoid getting lost.
            </p>

          </div>

          <div className="bg-white dark:bg-gray-800
            rounded-3xl p-6 shadow-md">

            <div className="text-5xl mb-4">🧑‍🤝‍🧑</div>

            <h3 className="text-xl font-bold mb-3">
              Explore Together
            </h3>

            <p>
              Always explore the woodland with
              a trusted adult.
            </p>

          </div>

          <div className="bg-white dark:bg-gray-800
            rounded-3xl p-6 shadow-md">

            <div className="text-5xl mb-4">🌿</div>

            <h3 className="text-xl font-bold mb-3">
              Respect Nature
            </h3>

            <p>
              Leave plants, animals and historical
              objects where you find them.
            </p>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-white
        py-8 px-6 text-center">

        <p>🌳 Discover. Explore. Protect.</p>

        <p className="text-sm mt-3">
          © {new Date().getFullYear()}
          {" "}Woodland Conservation Area.
          All Rights Reserved.
        </p>

      </footer>

    </div>
  );
};

export default KidsSitemap;
