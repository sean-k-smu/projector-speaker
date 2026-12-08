// Author: Princewill Ilomechine (A00478406), OpenAI ChatGPT
/**
 * @file KidsSitemap.jsx
 * @description Child-friendly interactive woodland map.
 */

import React, { useState, useEffect } from "react";
import {
  APIProvider,
  Map,
  Marker,
  AdvancedMarker,
} from "@vis.gl/react-google-maps";

import {
  IoVolumeHigh,
  IoLocation,
  IoClose,
  IoNavigate,
} from "react-icons/io5";

import trailHead from "../assets/hiking.png";
import farm from "../assets/farm.png";
import well from "../assets/water-well.png";
import sitting from "../assets/sitting.png";
import birch from "../assets/birch.png";

import dayBackground from "../assets/kids/kids-forest-day.webp";
import nightBackground from "../assets/kids/kids-forest-night.webp";

import tts from "../assets/tts";

const DEFAULT_CENTER = {
  lat: 44.6247822,
  lng: -63.920578,
};

const pointsOfInterest = [
  {
    id: 1,
    name: "Adventure Starting Point",
    originalName: "Trailhead",
    emoji: "🥾",
    googlePosition: {
      lat: 44.625028,
      lng: -63.921417,
    },
    icon: trailHead,
    color: "bg-green-100 dark:bg-green-900",
    description:
      "Your adventure begins here! Follow the one-kilometre woodland trail behind St. Paul's Church and discover the wonders of nature.",
  },
  {
    id: 2,
    name: "Hidden History",
    originalName: "Farmhouse Foundation",
    emoji: "🏚️",
    googlePosition: {
      lat: 44.625833,
      lng: -63.920972,
    },
    icon: farm,
    color: "bg-yellow-100 dark:bg-yellow-900",
    description:
      "Can you spot the old stones? A farming family once lived in a little cabin here. These stones help tell the story of their home.",
  },
  {
    id: 3,
    name: "The Old Water Well",
    originalName: "Well",
    emoji: "💧",
    googlePosition: {
      lat: 44.624022,
      lng: -63.920028,
    },
    icon: well,
    color: "bg-blue-100 dark:bg-blue-900",
    description:
      "Long ago, people collected water from this well. It helped families and their neighbours get the water they needed.",
  },
  {
    id: 4,
    name: "Nature Rest Stop",
    originalName: "Sitting Area",
    emoji: "🦋",
    googlePosition: {
      lat: 44.625028,
      lng: -63.920417,
    },
    icon: sitting,
    color: "bg-purple-100 dark:bg-purple-900",
    description:
      "Take a little break here. Listen to the wind, look at the trees and see what wonderful sounds you can hear.",
  },
  {
    id: 5,
    name: "The Golden Trees",
    originalName: "Coastal Yellow Birch",
    emoji: "🌳",
    googlePosition: {
      lat: 44.624,
      lng: -63.920056,
    },
    icon: birch,
    color: "bg-orange-100 dark:bg-orange-900",
    description:
      "Look for the beautiful yellow birch trees! Their golden bark makes them special and easier to recognise.",
  },
];

const KidsSitemap = ({ dark }) => {
  const [mapCenter, setMapCenter] =
    useState(DEFAULT_CENTER);

  const [mapZoom, setMapZoom] = useState(16);

  const [userLocation, setUserLocation] =
    useState(null);

  const [selectedPoi, setSelectedPoi] =
    useState(null);

  const [locationMessage, setLocationMessage] =
    useState("");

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
      "Every great explorer needs a map. " +
      "Tap a marker or choose an adventure spot " +
      "to discover something special about our woodland. " +
      "Remember to stay on the trails and explore with an adult."
    );
  };

  // Select a location and move the map to it
  const selectLocation = (poi) => {
    if (tts.isSpeaking()) {
      tts.stop();
    }

    setSelectedPoi(poi);
    setMapCenter(poi.googlePosition);
    setMapZoom(18);
  };

  const closeLocation = () => {
    if (tts.isSpeaking()) {
      tts.stop();
    }

    setSelectedPoi(null);
  };

  const resetMap = () => {
    closeLocation();
    setMapCenter(DEFAULT_CENTER);
    setMapZoom(16);
  };

  // Request the visitor's location
  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setLocationMessage(
        "Your browser cannot show your location."
      );
      return;
    }

    setLocationMessage("Finding your location...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        setUserLocation(coords);
        setMapCenter(coords);
        setMapZoom(16);

        setLocationMessage(
          "Your location is now shown on the map!"
        );
      },
      () => {
        setLocationMessage(
          "We couldn't find your location. Ask an adult to check your location settings."
        );
      }
    );
  };

  // Open the selected destination in Google Maps
  const handleGetDirections = () => {
    if (!selectedPoi) return;

    const { lat, lng } =
      selectedPoi.googlePosition;

    let url =
      `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

    if (userLocation) {
      url +=
        `&origin=${userLocation.lat},${userLocation.lng}`;
    }

    window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );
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

            <p>Tap a marker to learn about a place.</p>

          </div>

          <div className="bg-blue-100 dark:bg-blue-900
            rounded-3xl p-6 text-center shadow-md">

            <div className="text-5xl mb-4">🔍</div>

            <h3 className="text-xl font-bold mb-2">
              Zoom In
            </h3>

            <p>Use the plus and minus buttons to look closer.</p>

          </div>

          <div className="bg-yellow-100 dark:bg-yellow-900
            rounded-3xl p-6 text-center shadow-md">

            <div className="text-5xl mb-4">🧭</div>

            <h3 className="text-xl font-bold mb-2">
              Explore the Map
            </h3>

            <p>Move the map to discover different places.</p>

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

            <div className="flex flex-wrap gap-3">

              <button
                type="button"
                onClick={handleUseMyLocation}
                data-cy="kids-map-location"
                className="inline-flex items-center gap-2
                bg-blue-700 hover:bg-blue-600
                text-white rounded-full px-5 py-3"
              >
                <IoLocation className="text-xl" />
                Find My Location
              </button>

              <button
                type="button"
                onClick={resetMap}
                data-cy="kids-map-reset"
                className="bg-green-700 hover:bg-green-600
                text-white rounded-full px-5 py-3"
              >
                Reset Map
              </button>

            </div>

          </div>

          {locationMessage && (
            <p
              role="status"
              className="px-5 pb-4 text-sm"
            >
              {locationMessage}
            </p>
          )}

          {/* Google Maps */}
          <APIProvider
            apiKey={
              import.meta.env.VITE_GOOGLE_MAPS_API_KEY
            }
          >

            <div
              data-cy="kids-interactive-map"
              className="w-full h-[450px] md:h-[600px]"
            >

              <Map
                style={{
                  width: "100%",
                  height: "100%",
                }}
                center={mapCenter}
                zoom={mapZoom}
                mapId={
                  import.meta.env.VITE_GOOGLE_MAPS_MAP_ID
                }
                gestureHandling="cooperative"
                zoomControl={true}
                onCameraChanged={(event) => {
                  const { center, zoom } = event.detail;

                  setMapCenter(center);
                  setMapZoom(zoom);
                }}
              >

                {userLocation && (
                  <Marker position={userLocation} />
                )}

                {pointsOfInterest.map((poi) => (
                  <AdvancedMarker
                    key={poi.id}
                    position={poi.googlePosition}
                    title={poi.name}
                    onClick={() => selectLocation(poi)}
                  >

                    <div className="bg-white rounded-full
                      p-2 border-2 border-green-600
                      shadow-lg cursor-pointer">

                      <img
                        src={poi.icon}
                        alt={poi.name}
                        className="w-10 h-10 object-contain"
                      />

                    </div>

                  </AdvancedMarker>
                ))}

              </Map>

            </div>

          </APIProvider>

          {/* Selected Location Information */}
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

                <div className="text-6xl mb-4">
                  {selectedPoi.emoji}
                </div>

                <h2 className="text-3xl font-bold mb-2">
                  {selectedPoi.name}
                </h2>

                <p className="text-sm mb-5">
                  {selectedPoi.originalName}
                </p>

                <p className="text-xl max-w-3xl
                  mx-auto mb-6">
                  {selectedPoi.description}
                </p>

                <div className="flex flex-wrap
                  justify-center gap-4">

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

                  <button
                    type="button"
                    onClick={handleGetDirections}
                    className="inline-flex items-center gap-2
                    bg-blue-700 hover:bg-blue-600
                    text-white rounded-full px-6 py-3"
                  >
                    <IoNavigate className="text-xl" />
                    Get Directions
                  </button>

                </div>

                <p className="text-sm mt-4">
                  Ask an adult to help you with directions.
                </p>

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

              <div className="text-6xl mb-5">
                {poi.emoji}
              </div>

              <h3 className="text-2xl font-bold mb-2">
                {poi.name}
              </h3>

              <p className="text-sm mb-4">
                {poi.originalName}
              </p>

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
            Can you find all five adventure spots on the map?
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
