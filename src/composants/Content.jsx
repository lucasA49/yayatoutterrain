// src/composants/Content.jsx
import React, { useState } from "react";
import { Monitor, Smartphone, Laptop, TabletSmartphone } from "lucide-react";

export default function Content() {
  const [activeTab, setActiveTab] = useState("films");

  const catalog = {
    films: [
      {
        title: "Ant-Man",
        img: "/antman.jpg",
      },
      {
        title: "Guardians of the Galaxy",
        img: "/GuardiansoftheGalaxy.jpg",
      },
      {
        title: "Les Éternels",
        img: "/Éternels.jpg",
      },
      {
        title: "Black Panther",
        img: "/blackpanther.jpg",
      },
    ],
    series: [
      {
        title: "Breaking Bad",
        img: "/breakingbad.jpg",
      },
      {
        title: "Stranger Things",
        img: "/stranger.jpg",
      },
      {
        title: "The witcher",
        img: "/witcher.jpg",
      },
      {
        title: "Game of Thrones",
        img: "/gameof.jpg",
      },
    ],
    sports: [
      {
        title: "Football",
        img: "/foot.png",
      },
      {
        title: "Basketball",
        img: "/basket.png",
      },
      {
        title: "Tennis",
        img: "/tennis.png",
      },
      {
        title: "F1",
        img: "/f1.png",
      },
    ],
  };

  return (
    <section  id="contenu" className="py-24 bg-gray-50 text-center">
      <div className="max-w-6xl mx-auto px-6">
        {/* === Titre principal === */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-yellow-500 mb-3">
          Un catalogue riche et varié
        </h2>
        <p className="text-gray-500 mb-10">
          Des milliers d’heures de contenu disponible en streaming HD sur tous
          vos appareils.
        </p>

        {/* === Boutons filtres === */}
        <div className="flex justify-center gap-4 mb-12">
          {["films", "series", "sports"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full font-medium capitalize transition-all duration-300 ${
                activeTab === tab
                  ? "bg-purple-600 text-white shadow-md"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {tab === "films"
                ? "Films"
                : tab === "series"
                ? "Séries"
                : "Sports"}
            </button>
          ))}
        </div>

        {/* === Grille de contenu === */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-20">
          {catalog[activeTab].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:scale-105 hover:shadow-purple-300/30 transition-transform duration-300"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-[360px] object-cover"
              />
              <div className="p-4 text-left">
                <h3 className="text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* === Section compatibilité === */}
        <div className="text-center">
          <h3 className="text-purple-600 font-semibold mb-6 text-lg">
            Compatible avec tous vos appareils
          </h3>
          <div className="flex flex-wrap justify-center gap-10 text-gray-700">
            <div className="flex items-center gap-3">
              <div className="bg-purple-50 p-3 rounded-full">
                <Monitor className="w-5 h-5 text-purple-600" />
              </div>
              <span>Smart TV</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-purple-50 p-3 rounded-full">
                <Smartphone className="w-5 h-5 text-purple-600" />
              </div>
              <span>Mobile</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-purple-50 p-3 rounded-full">
                <Laptop className="w-5 h-5 text-purple-600" />
              </div>
              <span>Ordinateur</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-purple-50 p-3 rounded-full">
                <TabletSmartphone className="w-5 h-5 text-purple-600" />
              </div>
              <span>Tablette</span>
            </div>
          </div>
        </div>
      </div>
      
    </section>
  );
}
