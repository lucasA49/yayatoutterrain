// src/composants/Faq.jsx
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const questions = [
    {
      q: "Comment fonctionne LaSignature ?",
      a: "LaSignature vous permet d'accéder à plus de 11 450 chaînes TV, 67 400 films et 10 800 séries avec un seul abonnement. Selon votre pack choisi, vous pouvez regarder votre contenu depuis votre Smart TV, tablette ou téléphone.",
    },
    {
      q: "Quels packs sont disponibles ?",
      a: "Trois formules sont disponibles : le pack Basique, le pack Duo et le pack Full (le plus complet). Chaque offre vous donne accès à un large catalogue selon la durée choisie.",
    },
    {
      q: "Sur combien d'appareils puis-je utiliser  ?",
      a: "Selon le pack choisi, vous pouvez utiliser votre pack sur 1 à 2 appareils simultanément : Smart TV, tablette, ou téléphone.",
    },
    {
      q: "Comment fonctionne la clé HDMI ?",
      a: "La clé HDMI fournie est transportable dans le monde entier. Il suffit de la brancher sur un port HDMI et de la connecter au WiFi pour accéder immédiatement.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-gray-50 text-center">
      <div className="max-w-4xl mx-auto px-6">
        {/* === Titre principal === */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-yellow-500 mb-3">
          Questions fréquentes
        </h2>
        <p className="text-gray-500 mb-10">
          Tout ce que vous devez savoir sur LaSignature.
        </p>

        {/* === Liste FAQ === */}
        <div className="space-y-4">
          {questions.map((item, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-sm border border-gray-200 transition-all duration-300 text-left ${
                openIndex === index ? "shadow-md" : ""
              }`}
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex justify-between items-center px-5 py-4 text-left"
              >
                <span
                  className={`font-medium ${
                    openIndex === index
                      ? "text-yellow-500"
                      : "text-purple-700 hover:text-yellow-400"
                  }`}
                >
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    openIndex === index
                      ? "rotate-180 text-yellow-500"
                      : "text-purple-600"
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* === Contact bouton === */}
        <div className="mt-14">
          <p className="text-gray-600 mb-4">Vous avez d'autres questions ?</p>
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-8 py-3 rounded-full shadow-md transition-all">
            Contactez-nous
          </button>
        </div>
      </div>
    </section>
  );
}
