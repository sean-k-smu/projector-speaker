// Author: Princewill Ilomechine (A00478406), OpenAI ChatGPT
/**
 * @file KidsGallery.jsx
 * @description Child-friendly woodland photo gallery.
 */

import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { serverHost } from "../constants";
import tts from "../assets/tts";

import {
  IoVolumeHigh,
  IoClose,
  IoChevronBack,
  IoChevronForward,
  IoSearch,
} from "react-icons/io5";

import dayBackground from "../assets/kids/kids-forest-day.webp";
import nightBackground from "../assets/kids/kids-forest-night.webp";

const cardColors = [
  "bg-green-100 dark:bg-green-900",
  "bg-yellow-100 dark:bg-yellow-900",
  "bg-blue-100 dark:bg-blue-900",
  "bg-purple-100 dark:bg-purple-900",
  "bg-orange-100 dark:bg-orange-900",
  "bg-pink-100 dark:bg-pink-900",
];

const KidsGallery = ({ dark }) => {

  const [imageArray, setImageArray] = useState([]);
  const [checkingServer, setCheckingServer] = useState(true);
  const [serverUp, setServerUp] = useState(true);

  const [visibleCount, setVisibleCount] = useState(9);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const [description, setDescription] = useState("");
  const [loadingDescription, setLoadingDescription] =
    useState(false);

  const [retryCount, setRetryCount] = useState(0);

  const dialogRef = useRef(null);

  const selectedItem =
    selectedIndex !== null
      ? imageArray[selectedIndex]
      : null;

  // Retrieve approved gallery photographs
  useEffect(() => {

    const controller = new AbortController();

    async function getImages() {

      setCheckingServer(true);

      try {

        const response = await axios.get(
          `${serverHost}/api/acceptedImages`,
          {
            timeout: 5000,
            signal: controller.signal,
          }
        );

        if (controller.signal.aborted) return;

        if (!Array.isArray(response.data)) {
          throw new Error("Invalid gallery response");
        }

        setImageArray(response.data);
        setServerUp(true);
        setVisibleCount(9);

      } catch (error) {

        if (!controller.signal.aborted) {
          setServerUp(false);
        }

      } finally {

        if (!controller.signal.aborted) {
          setCheckingServer(false);
        }

      }

    }

    getImages();

    return () => controller.abort();

  }, [retryCount]);

  // Retrieve the selected photograph's description
  useEffect(() => {

    if (!selectedItem) return;

    const controller = new AbortController();

    async function getDescription() {

      setDescription("");
      setLoadingDescription(true);

      try {

        const response = await axios.get(
          `${serverHost}/api/description/${encodeURIComponent(selectedItem)}`,
          {
            timeout: 5000,
            signal: controller.signal,
          }
        );

        if (controller.signal.aborted) return;

        setDescription(
          response.data.description ||
          "What interesting things can you spot in this photo?"
        );

      } catch (error) {

        if (!controller.signal.aborted) {
          setDescription(
            "Take a closer look! What can you discover in this photograph?"
          );
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoadingDescription(false);
        }

      }

    }

    getDescription();

    return () => controller.abort();

  }, [selectedItem]);

  // Open and close the photo viewer
  useEffect(() => {

    const dialog = dialogRef.current;

    if (selectedItem && dialog && !dialog.open) {
      dialog.showModal();
    } else if (!selectedItem && dialog?.open) {
      dialog.close();
    }

  }, [selectedItem]);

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
      "Welcome to Forest Photo Adventures! " +
      "Discover the wonderful sights of our woodland. " +
      "Choose a photograph to take a closer look. " +
      "Can you spot any animals, plants or beautiful trees? " +
      "Let's explore together!"
    );

  };

  const openPhoto = (index) => {

    if (tts.isSpeaking()) {
      tts.stop();
    }

    setDescription("");
    setLoadingDescription(true);
    setSelectedIndex(index);

  };

  const closePhoto = () => {

    if (tts.isSpeaking()) {
      tts.stop();
    }

    setSelectedIndex(null);
    setDescription("");
    setLoadingDescription(false);

  };

  const previousPhoto = () => {

    if (selectedIndex > 0) {
      openPhoto(selectedIndex - 1);
    }

  };

  const nextPhoto = () => {

    if (selectedIndex < imageArray.length - 1) {
      openPhoto(selectedIndex + 1);
    }

  };

  const visibleImages = imageArray.slice(0, visibleCount);

  return (

    <div
      data-cy="kids-gallery"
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

          Forest Photo Adventures!

        </h1>

        <p className="text-xl md:text-2xl
          max-w-3xl mx-auto mb-8">

          Grab your explorer hat and discover
          the wonderful sights of our woodland!

        </p>

        <button
          type="button"
          onClick={listenToIntroduction}
          data-cy="kids-gallery-listen"
          className="inline-flex items-center gap-3
          bg-white text-green-900 hover:bg-green-100
          rounded-full px-6 py-4 shadow-lg font-bold"
        >

          <IoVolumeHigh className="text-2xl" />

          Listen and Explore

        </button>

      </header>

      {/* Gallery Introduction */}
      <section className="py-12 px-6 text-center">

        <h2 className="text-3xl md:text-4xl
          font-bold mb-5">

          📸 Discover Our Woodland!

        </h2>

        <p className="text-xl max-w-3xl mx-auto">

          Our woodland is full of amazing sights.
          Choose a photograph to discover something new!

        </p>

        {!checkingServer && serverUp && (

          <p
            aria-live="polite"
            className="mt-5 font-bold"
          >

            {imageArray.length} photographs to explore!

          </p>

        )}

      </section>

      {/* Gallery Content */}
      <section className="px-6 pb-14">

        {/* Loading State */}
        {checkingServer && (

          <div
            role="status"
            data-cy="kids-gallery-loading"
            className="max-w-2xl mx-auto
            bg-yellow-100 dark:bg-yellow-900
            rounded-3xl p-10 text-center shadow-md"
          >

            <div className="text-6xl mb-5">📸</div>

            <h3 className="text-2xl font-bold mb-4">
              Getting Your Photos Ready!
            </h3>

            <p className="text-lg">
              Your woodland adventure will begin shortly.
            </p>

          </div>

        )}

        {/* Server Offline State */}
        {!checkingServer && !serverUp && (

          <div
            data-cy="kids-gallery-offline"
            className="max-w-2xl mx-auto
            bg-yellow-100 dark:bg-yellow-900
            rounded-3xl p-10 text-center shadow-md"
          >

            <div className="text-6xl mb-5">🦉</div>

            <h3 className="text-3xl font-bold mb-4">
              Oh, Hoot!
            </h3>

            <p className="text-lg mb-6">
              Our woodland photos are taking a little break.
              Let's try again!
            </p>

            <button
              type="button"
              onClick={() => setRetryCount(
                previous => previous + 1
              )}
              className="bg-green-700 hover:bg-green-600
              text-white rounded-full px-6 py-3"
            >

              Try Again

            </button>

          </div>

        )}

        {/* Empty Gallery */}
        {!checkingServer &&
          serverUp &&
          imageArray.length === 0 && (

          <div className="max-w-2xl mx-auto
            bg-blue-100 dark:bg-blue-900
            rounded-3xl p-10 text-center shadow-md">

            <div className="text-6xl mb-5">🌱</div>

            <h3 className="text-2xl font-bold mb-4">
              More Adventures Coming Soon!
            </h3>

            <p className="text-lg">
              There aren't any photographs here yet.
              Come back to explore another time!
            </p>

          </div>

        )}

        {/* Photo Grid */}
        {!checkingServer && serverUp && (

          <div
            data-cy="kids-gallery-grid"
            className="max-w-6xl mx-auto grid
            grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >

            {visibleImages.map((filename, index) => (

              <article
                key={filename}
                className={`${cardColors[index % cardColors.length]}
                rounded-3xl overflow-hidden shadow-lg
                motion-safe:transition-transform
                motion-safe:hover:-translate-y-1`}
              >

                <button
                  type="button"
                  onClick={() => openPhoto(index)}
                  aria-label={`View woodland photograph ${index + 1}`}
                  className="block w-full overflow-hidden"
                >

                  <img
                    src={`${serverHost}/api/accepted/${encodeURIComponent(filename)}`}
                    alt={`Woodland photograph ${index + 1}`}
                    loading="lazy"
                    className="w-full h-56 md:h-64
                    object-cover motion-safe:transition-transform
                    motion-safe:hover:scale-105"
                  />

                </button>

                <div className="p-5 text-center">

                  <h3 className="text-xl font-bold mb-4">

                    Woodland Discovery #{index + 1}

                  </h3>

                  <button
                    type="button"
                    onClick={() => openPhoto(index)}
                    data-cy="kids-gallery-view-photo"
                    className="inline-flex items-center gap-2
                    bg-green-700 hover:bg-green-600
                    text-white rounded-full px-5 py-3
                    font-bold shadow-sm"
                  >

                    <IoSearch className="text-xl" />

                    Take a Closer Look

                  </button>

                </div>

              </article>

            ))}

          </div>

        )}

        {/* Discover More Button */}
        {!checkingServer &&
          serverUp &&
          visibleCount < imageArray.length && (

          <div className="text-center mt-10">

            <button
              type="button"
              onClick={() => setVisibleCount(
                previous => previous + 9
              )}
              data-cy="kids-gallery-load-more"
              className="bg-green-700 hover:bg-green-600
              text-white rounded-full px-8 py-4
              text-lg font-bold shadow-md"
            >

              Discover More Photos →

            </button>

          </div>

        )}

      </section>

      {/* Explorer Mission */}
      <section className="px-6 pb-14">

        <div className="max-w-4xl mx-auto
          bg-yellow-100 dark:bg-yellow-900
          rounded-3xl p-8 text-center shadow-md">

          <div className="text-6xl mb-4">📷</div>

          <h2 className="text-3xl font-bold mb-5">
            Your Explorer Mission!
          </h2>

          <p className="text-xl mb-8">

            How many of these woodland wonders
            can you spot in our photographs?

          </p>

          <div className="grid grid-cols-2
            md:grid-cols-4 gap-4">

            {[
              { emoji: "🌳", label: "Trees" },
              { emoji: "🦋", label: "Animals" },
              { emoji: "🌸", label: "Flowers" },
              { emoji: "🍄", label: "Mushrooms" },
            ].map((item) => (

              <div
                key={item.label}
                className="bg-white dark:bg-gray-800
                rounded-2xl p-5 shadow-sm"
              >

                <div className="text-5xl mb-3">
                  {item.emoji}
                </div>

                <p className="font-bold">
                  {item.label}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Photo Contribution Information */}
      <section className="px-6 pb-14">

        <div className="max-w-4xl mx-auto
          bg-blue-100 dark:bg-blue-900
          rounded-3xl p-8 text-center shadow-md">

          <div className="text-5xl mb-4">🌟</div>

          <h2 className="text-2xl font-bold mb-4">

            Become a Woodland Photographer!

          </h2>

          <p className="text-lg">

            Have you taken a wonderful woodland photograph?
            Ask an adult to help you share it through
            our regular Gallery.

          </p>

        </div>

      </section>

      {/* Enlarged Photo Viewer */}
      <dialog
        ref={dialogRef}
        onCancel={(event) => {
          event.preventDefault();
          closePhoto();
        }}
        aria-labelledby="kids-photo-title"
        data-cy="kids-gallery-modal"
        className="m-auto w-11/12 max-w-4xl
        max-h-[90vh] overflow-y-auto rounded-3xl
        p-0 bg-white dark:bg-gray-800
        text-green-900 dark:text-yellow-100
        shadow-2xl backdrop:bg-black/70"
      >

        {selectedItem && (

          <div className="relative">

            {/* Close Button */}
            <button
              type="button"
              onClick={closePhoto}
              aria-label="Close photograph"
              data-cy="kids-gallery-close"
              className="absolute top-4 right-4 z-10
              bg-white text-green-900 rounded-full
              p-3 shadow-lg"
            >

              <IoClose className="text-3xl" />

            </button>

            {/* Enlarged Photograph */}
            <div className="bg-gray-100 dark:bg-gray-950">

              <img
                src={`${serverHost}/api/accepted/${encodeURIComponent(selectedItem)}`}
                alt={`Woodland photograph ${selectedIndex + 1}`}
                className="w-full max-h-[55vh] object-contain"
              />

            </div>

            {/* Photo Information */}
            <div className="p-6 md:p-8 text-center">

              <h2
                id="kids-photo-title"
                className="text-3xl font-bold mb-3"
              >

                Woodland Discovery #{selectedIndex + 1}

              </h2>

              <p className="text-sm mb-5">

                Photo {selectedIndex + 1} of {imageArray.length}

              </p>

              <h3 className="text-xl font-bold mb-3">

                What Can You Discover?

              </h3>

              <p
                aria-live="polite"
                className="text-lg leading-relaxed mb-6"
              >

                {loadingDescription
                  ? "Discovering more about this photograph..."
                  : description}

              </p>

              {/* Description Narration */}
              <button
                type="button"
                disabled={loadingDescription}
                onClick={() => tts.toggleSpeak(description)}
                className="inline-flex items-center gap-3
                bg-green-700 hover:bg-green-600
                disabled:opacity-50 text-white
                rounded-full px-6 py-3"
              >

                <IoVolumeHigh className="text-2xl" />

                Listen and Learn

              </button>

              {/* Photo Navigation */}
              <div className="flex flex-wrap items-center
                justify-center gap-4 mt-8">

                <button
                  type="button"
                  onClick={previousPhoto}
                  disabled={selectedIndex === 0}
                  data-cy="kids-gallery-previous"
                  className="inline-flex items-center gap-2
                  bg-blue-700 hover:bg-blue-600
                  disabled:opacity-40
                  disabled:cursor-not-allowed
                  text-white rounded-full px-5 py-3"
                >

                  <IoChevronBack className="text-xl" />

                  Previous Photo

                </button>

                <button
                  type="button"
                  onClick={nextPhoto}
                  disabled={
                    selectedIndex === imageArray.length - 1
                  }
                  data-cy="kids-gallery-next"
                  className="inline-flex items-center gap-2
                  bg-blue-700 hover:bg-blue-600
                  disabled:opacity-40
                  disabled:cursor-not-allowed
                  text-white rounded-full px-5 py-3"
                >

                  Next Photo

                  <IoChevronForward className="text-xl" />

                </button>

              </div>

              <button
                type="button"
                onClick={closePhoto}
                className="block mx-auto mt-6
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

export default KidsGallery;
