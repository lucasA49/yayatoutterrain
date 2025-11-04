import React from "react";
import { CheckCircle, MessageCircle } from "lucide-react";

export default function Pricing() {
  const packs = [
    {
      name: "PACK BASIQUE",
      desc: "Idéal pour découvrir le service",
      price: "80",
      details: [
        "+ 12 000 chaînes tv",
        "+ 65 000 films",
        "+ 12 000 séries",
        "Accès de 1 an sur smart tv, tablette et téléphone",
      ],
      popular: true,
      buttonText: "Obtenir cette offre",
      buttonStyle:
        "border border-white/60 text-white/90 hover:bg-white/10 transition-all",
    },
    {
      name: "PACK DUO",
      desc: "Notre offre la plus complète",
      price: "120",
      details: [
         "+ 12 000 chaînes tv",
        "+ 65 000 films",
        "+ 12 000 séries",
        "Accès de 2 ans ou 2 accès de 1 an sur smart tv, tablette et téléphone",
      ],
      popular: false,
      buttonText: "Choisir PACK FULL",
      buttonStyle:
        "bg-yellow-400 hover:bg-yellow-300 text-black font-semibold transition-all",
    },
    {
      name: "PACK FULL ",
      desc: "Pour une expérience complète",
      price: "130",
      details: [
        "+ 12 000 chaînes tv",
        "+ 65 000 films",
        "+ 12 000 séries",
        "Accès de 1 an sur smart tv, tablette et téléphone",
        "Clé HDMI incluse",
      ],
      popular: false,
      buttonText: "Découvrir PACK DUO",
      buttonStyle:
        "border border-white/60 text-white/90 hover:bg-white/10 transition-all",
    },
    {
      name: "PACK FULL DUO",
      desc: "Pour partager en famille",
      price: "160",
      details: [
       "+ 12 000 chaînes tv",
        "+ 65 000 films",
        "+ 12 000 séries",
        "Accès de 2 ans ou 2 accès de 1 an sur smart tv, tablette et téléphone",
        "Clé HDMI incluse",
      ],
      popular: false,
      small: true,
      buttonText: "Essayer PACK MINI",
      buttonStyle:
        "border border-white/60 text-white/90 hover:bg-white/10 transition-all",
    },
  ];

  return (
    <section id="abonnements" className="py-24 bg-gray-50 text-center">
      {/* === TITRE === */}
      <h2 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-yellow-500 mb-3">
        Découvrez nos différents <br className="md:hidden" /> pack de streaming
      </h2>
      <p className="text-gray-500 mb-16">Des packs adaptés à vos besoins</p>

      {/* === CARTES === */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6">
        {packs.map((pack, i) => (
          <div
            key={i}
            className={`relative rounded-3xl ${
              pack.small ? "p-5 text-sm" : "p-8"
            } text-left shadow-xl transition-all duration-300
              bg-gradient-to-br from-[#612ad0] to-[#7835e4] text-white hover:scale-105 ${
                pack.popular ? "border-4 border-yellow-400" : ""
              }`}
          >
            {/* Bande populaire */}
            {pack.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-sm font-semibold px-4 py-1 rounded-full shadow">
                Le plus populaire
              </div>
            )}

            <h3
              className={`${
                pack.small ? "text-lg" : "text-xl"
              } font-extrabold mb-1`}
            >
              {pack.name}
            </h3>
            <p className="text-white/80 mb-4">{pack.desc}</p>

            <p
              className={`${
                pack.small ? "text-4xl" : "text-5xl"
              } font-extrabold text-yellow-400 mb-6`}
            >
              {pack.price}
              <span className="text-2xl align-top">€</span>
            </p>

            <ul className="space-y-3 mb-8">
              {pack.details.map((d, idx) => (
                <li
                  key={idx}
                  className={`flex items-start gap-3 ${
                    pack.small ? "text-xs" : "text-sm"
                  }`}
                >
                  <CheckCircle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <button
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-full ${pack.buttonStyle}`}
            >
              <MessageCircle className="w-4 h-4" />
              {pack.buttonText}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
