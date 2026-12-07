// Author: Princewill Ilomechine (A00478406), OpenAI ChatGPT
/**
 * @file KidsEcosystem.jsx
 * @description Child-friendly ecosystem explorer for Kids Mode.
 */

import React, { useState, useEffect, useRef } from "react";
import data from "../data/EcosystemData";
import tts from "../assets/tts";
import { IoVolumeHigh, IoSearch, IoClose } from "react-icons/io5";
import dayBackground from "../assets/kids/kids-forest-day.webp";
import nightBackground from "../assets/kids/kids-forest-night.webp";

const KidsEcosystem = ({ dark }) => {
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(9);
  const [selectedItem, setSelectedItem] = useState(null);
  const dialogRef = useRef(null);

  const categories = [
    {
      value: "All",
      label: "All Friends",
      icon: "🌍",
      color: "bg-blue-100 dark:bg-blue-900"
    },
    {
      value: "Fauna",
      label: "Animals",
      icon: "🐢",
      color: "bg-yellow-100 dark:bg-yellow-900"
    },
    {
      value: "Flora",
      label: "Plants",
      icon: "🌿",
      color: "bg-green-100 dark:bg-green-900"
    },
    {
      value: "Fungi",
      label: "Fungi & More",
      icon: "🍄",
      color: "bg-purple-100 dark:bg-purple-900"
    }
  ];

  const categoryNames = {
    Fauna: "Animal",
    Flora: "Plant",
    Fungi: "Fungi & More"
  };

  const categoryIcons = {
    Fauna: "🐢",
    Flora: "🌿",
    Fungi: "🍄"
  };

  // Filter species using category and search term
  const filteredData = data.filter((item) => {
    const matchesCategory =
      filter === "All" || item.category === filter;

    const query = searchTerm.trim().toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      (categoryNames[item.category] || "")
        .toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const visibleData = filteredData.slice(0, visibleCount);

  // Reset displayed species when filters change
  const handleCategoryChange = (category) => {
    setFilter(category);
    setVisibleCount(9);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setVisibleCount(9);
  };

  // Stop narration when leaving the page
  useEffect(() => {
    return () => {
      if (tts.isSpeaking()) {
        tts.stop();
      }
    };
  }, []);

  // Open and close the accessible species dialog
  useEffect(() => {
    const dialog = dialogRef.current;

    if (selectedItem && dialog && !dialog.open) {
      dialog.showModal();
    } else if (!selectedItem && dialog?.open) {
      dialog.close();
    }
  }, [selectedItem]);

  const openSpecies = (item) => {
    if (tts.isSpeaking()) {
      tts.stop();
    }

    setSelectedItem(item);
  };

  const closeSpecies = () => {
    if (tts.isSpeaking()) {
      tts.stop();
    }

    setSelectedItem(null);
  };

  const listenToIntroduction = () => {
    tts.toggleSpeak(
      "Meet our woodland friends! " +
      "Our woodland is home to many amazing animals, " +
      "plants and fungi. " +
      "Choose a category or search for a woodland friend. " +
      "Select a picture to discover more about it. " +
      "Remember to enjoy nature without disturbing it."
    );
  };

  return (
    <div
      data-cy="kids-ecosystem"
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
          ), url(${dark ? nightBackground : dayBackground})`
        }}
      >

        <h1 className="kids-welcome-title text-4xl
          md:text-6xl font-bold mb-6">
          Meet Our Woodland Friends!
        </h1>

        <p className="text-xl md:text-2xl
          max-w-3xl mx-auto mb-8">
          Discover the amazing animals, plants and fungi
          that call our woodland home!
        </p>

        <button
          type="button"
          onClick={listenToIntroduction}
          data-cy="kids-ecosystem-listen"
          className="inline-flex items-center gap-3
          bg-white text-green-900 hover:bg-green-100
          rounded-full px-6 py-4 shadow-lg font-bold"
        >
          <IoVolumeHigh className="text-2xl" />
          Listen and Learn
        </button>

      </header>

      {/* Category Selection */}
      <section className="py-12 px-6">

        <h2 className="text-3xl md:text-4xl
          text-center font-bold mb-4">
          Choose What to Explore
        </h2>

        <p className="text-center text-lg mb-8">
          Pick a group of woodland friends!
        </p>

        <div className="max-w-5xl mx-auto grid
          grid-cols-2 md:grid-cols-4 gap-4">

          {categories.map((category) => (
            <button
              key={category.value}
              type="button"
              onClick={() =>
                handleCategoryChange(category.value)
              }
              aria-pressed={filter === category.value}
              data-cy={`kids-filter-${category.value}`}
              className={`${category.color}
                rounded-3xl p-5 md:p-7 shadow-md
                motion-safe:transition-transform
                motion-safe:hover:scale-105 ${
                  filter === category.value
                    ? "ring-4 ring-green-600 dark:ring-yellow-300"
                    : ""
                }`}
            >

              <div
                className="text-5xl md:text-6xl mb-4"
                aria-hidden="true"
              >
                {category.icon}
              </div>

              <h3 className="text-lg md:text-xl font-bold">
                {category.label}
              </h3>

            </button>
          ))}

        </div>
      </section>

      {/* Search Section */}
      <section className="px-6 pb-8">

        <div className="max-w-2xl mx-auto flex
          items-center gap-3 bg-white dark:bg-gray-800
          rounded-full px-5 py-4 shadow-md
          border-2 border-green-300 dark:border-green-700">

          <IoSearch className="text-2xl shrink-0" />

          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Find a woodland friend..."
            aria-label="Search woodland species"
            data-cy="kids-species-search"
            className="w-full min-w-0 bg-transparent
            text-lg outline-none
            placeholder:text-gray-500
            dark:placeholder:text-gray-300"
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setVisibleCount(9);
              }}
              aria-label="Clear search"
              className="text-2xl"
            >
              <IoClose />
            </button>
          )}

        </div>

        <p
          aria-live="polite"
          className="text-center mt-5 text-lg"
        >
          {filteredData.length} woodland friends found!
        </p>

      </section>

      {/* Species Cards */}
      <section className="px-6 pb-14">

        <div
          data-cy="kids-species-grid"
          className="max-w-6xl mx-auto grid
          grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >

          {visibleData.map((item, index) => (
            <article
              key={`${item.name}-${index}`}
              className="bg-white dark:bg-gray-800
              rounded-3xl overflow-hidden shadow-lg
              motion-safe:transition-transform
              motion-safe:hover:-translate-y-1"
            >

              <button
                type="button"
                onClick={() => openSpecies(item)}
                aria-label={`Learn about ${item.name}`}
                className="block w-full"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-56 md:h-64 object-cover"
                />
              </button>

              <div className="p-6 text-center">

                <span className="inline-block
                  bg-green-100 dark:bg-green-900
                  rounded-full px-4 py-1 text-sm mb-4">

                  {categoryIcons[item.category]}{" "}
                  {categoryNames[item.category] || item.category}

                </span>

                <h3 className="text-2xl font-bold mb-5">
                  {item.name}
                </h3>

                <button
                  type="button"
                  onClick={() => openSpecies(item)}
                  data-cy="kids-learn-species"
                  className="bg-green-700 hover:bg-green-600
                  text-white rounded-full px-6 py-3
                  font-bold shadow-sm"
                >
                  Learn About Me!
                </button>

              </div>

            </article>
          ))}

        </div>

        {/* Empty Search Results */}
        {filteredData.length === 0 && (
          <div className="text-center py-12">

            <div className="text-6xl mb-5">🔍</div>

            <h3 className="text-2xl font-bold mb-3">
              No Woodland Friends Found!
            </h3>

            <p className="text-lg mb-6">
              Try another name or choose a different group.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setFilter("All");
                setVisibleCount(9);
              }}
              className="bg-green-700 text-white
              rounded-full px-6 py-3"
            >
              Explore All Friends
            </button>

          </div>
        )}

        {/* Load More Species */}
        {visibleCount < filteredData.length && (
          <div className="text-center mt-10">

            <button
              type="button"
              onClick={() =>
                setVisibleCount((previous) => previous + 9)
              }
              data-cy="kids-load-more"
              className="bg-green-700 hover:bg-green-600
              text-white rounded-full px-8 py-4
              text-lg font-bold shadow-md"
            >
              Discover More Friends →
            </button>

          </div>
        )}

      </section>

      {/* Nature Safety Tip */}
      <section className="px-6 pb-14">

        <div className="max-w-4xl mx-auto
          bg-yellow-100 dark:bg-yellow-900
          rounded-3xl p-8 text-center shadow-md">

          <div className="text-5xl mb-4">💡</div>

          <h2 className="text-3xl font-bold mb-4">
            Explorer Tip!
          </h2>

          <p className="text-xl">
            Look closely, but remember not to touch,
            pick or eat unfamiliar plants and mushrooms.
            Give wild animals plenty of space!
          </p>

        </div>

      </section>

      {/* Species Information Dialog */}
      <dialog
        ref={dialogRef}
        onCancel={(event) => {
          event.preventDefault();
          closeSpecies();
        }}
        aria-labelledby="kids-species-title"
        data-cy="kids-species-modal"
        className="w-11/12 max-w-2xl max-h-[90vh]
        overflow-y-auto rounded-3xl p-0
        bg-white dark:bg-gray-800
        text-green-900 dark:text-yellow-100
        shadow-2xl backdrop:bg-black/70"
      >

        {selectedItem && (
          <div className="relative">

            <button
              type="button"
              onClick={closeSpecies}
              aria-label="Close species information"
              className="absolute top-4 right-4 z-10
              bg-white text-green-900 rounded-full
              p-3 text-2xl shadow-lg"
            >
              <IoClose />
            </button>

            <img
              src={selectedItem.image}
              alt={selectedItem.name}
              className="w-full h-64 md:h-80 object-cover"
            />

            <div className="p-6 md:p-8 text-center">

              <span className="inline-block
                bg-green-100 dark:bg-green-900
                rounded-full px-4 py-2 mb-4">

                {categoryIcons[selectedItem.category]}{" "}
                {categoryNames[selectedItem.category] ||
                  selectedItem.category}

              </span>

              <h2
                id="kids-species-title"
                className="text-3xl font-bold mb-5"
              >
                {selectedItem.name}
              </h2>

              <h3 className="text-xl font-bold mb-3">
                Get to Know Me!
              </h3>

              <p className="text-lg leading-relaxed mb-6">
                {selectedItem.description}
              </p>

              <button
                type="button"
                onClick={() =>
                  tts.toggleSpeak(
                    `${selectedItem.name}. ` +
                    selectedItem.description
                  )
                }
                className="inline-flex items-center gap-3
                bg-green-700 hover:bg-green-600
                text-white rounded-full px-6 py-4"
              >
                <IoVolumeHigh className="text-2xl" />
                Listen to My Story
              </button>

              <button
                type="button"
                onClick={closeSpecies}
                className="block mx-auto mt-5
                underline font-bold"
              >
                Keep Exploring
              </button>

            </div>

          </div>
        )}

      </dialog>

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

export default KidsEcosystem;
