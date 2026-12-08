// Author: Princewill Ilomechine (A00478406), OpenAI ChatGPT

/**
 * @file KidsAbout.jsx
 * @description Child-friendly About page for Woodland Explorer mode.
 */

import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { IoVolumeHigh } from "react-icons/io5";
import dayBackground from "../assets/kids/kids-forest-day.webp";
import nightBackground from "../assets/kids/kids-forest-night.webp";
import tts from "../assets/tts";

const KidsAbout = ({ dark }) => {
  const navigate = useNavigate();

  const sections = [
    {
      icon: "🦉",
      title: "Meet Our Woodland Friends",
      description:
        "Our forest is home to amazing animals, beautiful plants, mushrooms and many other living things.",
      detail:
        "Animals, plants and fungi all have important jobs in keeping the forest healthy.",
      color: "bg-green-100 dark:bg-green-900"
    },
    {
      icon: "📖",
      title: "Stories of Our Forest",
      description:
        "Every tree and stone has a story to tell!",
      detail:
        "Our woodland is part of the natural history of St. Margaret's Bay. Exploring it helps us learn about nature and its past.",
      color: "bg-yellow-100 dark:bg-yellow-900"
    },
    {
      icon: "💚",
      title: "Why We Protect Nature",
      description:
        "Help us keep our woodland safe and healthy!",
      detail:
        "We protect the homes of plants and animals, care for the environment and help people learn about nature.",
      color: "bg-blue-100 dark:bg-blue-900"
    },
    {
      icon: "🌱",
      title: "Growing a Greener Future",
      description:
        "Together, we can make the world a greener place!",
      detail:
        "We want our forest to stay healthy so that children in the future can enjoy and protect it too.",
      color: "bg-purple-100 dark:bg-purple-900"
    }
  ];

  const handleTextToSpeech = () => {
    const text = `
      Discover Our Forest!

      Welcome to a wonderful world of trees, animals and exciting discoveries!

      The St. Margaret's Bay Woodland Conservation Area is a special place
      where plants and animals can live and grow. We work together to keep
      our forest healthy and beautiful.


      ${sections.map(
        (section) =>
          `${section.title}.
           ${section.description}
           ${section.detail}`
      ).join(" ")}

      Did you know?
      Trees provide food and shelter for many
      different animals.

      Become a Forest Hero!
      Stay on the trails, respect wildlife,
      and take your litter home.
    `;

    if (tts.isSpeaking()) {
      tts.stop();
    } else {
      tts.speak(text);
    }
  };

  useEffect(() => {
    return () => {
      if (tts.isSpeaking()) {
        tts.stop();
      }
    };
  }, []);

  return (
    <div
      data-cy="kids-about"
      className="min-h-screen bg-green-50 dark:bg-gray-900
      text-green-900 dark:text-yellow-100"
    >

      {/* Welcome Section */}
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
          Discover Our Forest!
        </h1>

        <p className="text-xl md:text-2xl
          max-w-3xl mx-auto mb-8">
          Welcome to a wonderful world of trees,
          animals and exciting discoveries!
        </p>

        <button
          type="button"
          onClick={handleTextToSpeech}
          data-cy="kids-about-listen"
          className="inline-flex items-center gap-3
          bg-white text-green-900 hover:bg-green-100
          px-6 py-4 rounded-full shadow-lg font-bold"
        >
          <IoVolumeHigh className="text-2xl" />
          Listen to Our Story
        </button>

      </header>

      {/* Introduction */}
      <section className="py-12 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-5">
          A Special Place for Nature
        </h2>

        <p className="text-xl max-w-3xl mx-auto">
          The St. Margaret's Bay Woodland Conservation
          Area is a special place where plants and
          animals can live and grow. We work together
          to keep our forest healthy and beautiful.
        </p>
      </section>

      {/* Educational Cards */}
      <section className="pb-16 px-6">

        <h2 className="text-3xl md:text-4xl
          font-bold text-center mb-10">
          What Makes Our Forest Special?
        </h2>

        <div className="max-w-5xl mx-auto grid
          grid-cols-1 md:grid-cols-2 gap-6">

          {sections.map((section) => (
            <article
              key={section.title}
              className={`${section.color}
              rounded-3xl p-8 shadow-md text-center`}
            >

              <div
                className="text-6xl mb-5"
                aria-hidden="true"
              >
                {section.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {section.title}
              </h3>

              <p className="text-lg mb-5">
                {section.description}
              </p>

              <details className="mt-4">

                <summary
                  className="cursor-pointer bg-green-700
                  hover:bg-green-600 text-white
                  rounded-full px-5 py-3 font-bold"
                >
                  Discover More
                </summary>

                <p className="mt-5 text-lg">
                  {section.detail}
                </p>

              </details>

            </article>
          ))}

        </div>
      </section>

      {/* Fun Fact */}
      <section className="px-6 pb-14">

        <div className="max-w-4xl mx-auto
          bg-yellow-100 dark:bg-yellow-900
          rounded-3xl p-8 text-center shadow-md">

          <div className="text-5xl mb-4">💡</div>

          <h2 className="text-3xl font-bold mb-4">
            Did You Know?
          </h2>

          <p className="text-xl">
            Trees provide food and shelter for many
            different animals!
          </p>

        </div>

      </section>

      {/* Forest Hero Section */}
      <section className="bg-green-200
        dark:bg-green-950 py-14 px-6 text-center">

        <div className="text-6xl mb-5">🌍</div>

        <h2 className="text-3xl md:text-4xl
          font-bold mb-5">
          Become a Forest Hero!
        </h2>

        <p className="text-xl mb-8">
          Even small actions can make a big difference
          to nature.
        </p>

        <div className="max-w-4xl mx-auto grid
          grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white dark:bg-gray-800
            rounded-3xl p-6 shadow-md">
            <div className="text-5xl mb-4">🥾</div>
            <h3 className="text-xl font-bold">
              Stay on the Trails
            </h3>
            <p className="mt-3">
              Help protect the plants growing nearby.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800
            rounded-3xl p-6 shadow-md">
            <div className="text-5xl mb-4">🐿️</div>
            <h3 className="text-xl font-bold">
              Respect Wildlife
            </h3>
            <p className="mt-3">
              Watch animals without disturbing them.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800
            rounded-3xl p-6 shadow-md">
            <div className="text-5xl mb-4">♻️</div>
            <h3 className="text-xl font-bold">
              Keep Nature Clean
            </h3>
            <p className="mt-3">
              Always take your litter home.
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={() => navigate("/ecosystem")}
          className="mt-10 bg-green-700
          hover:bg-green-600 text-white
          rounded-full px-8 py-4 font-bold shadow-md"
        >
          Meet Our Woodland Friends →
        </button>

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

export default KidsAbout;
