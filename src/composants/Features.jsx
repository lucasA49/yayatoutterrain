// src/composants/Features.jsx
import React from "react";
import { Tv, Zap, User, Sparkles } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Tv className="w-7 h-7 text-orange-400" />,
      title: "Contenu diversifié",
      desc: "Accédez à des milliers de films, séries, événements sportifs et documentaires depuis une interface unique.",
    },
    {
      icon: <Zap className="w-7 h-7 text-orange-400" />,
      title: "Qualité optimale",
      desc: "Profitez d'un streaming en 4K HDR sans interruption sur tous vos appareils grâce à notre technologie adaptative.",
    },
    {
      icon: <User className="w-7 h-7 text-orange-400" />,
      title: "Personnalisation",
      desc: "Un profil qui s'adapte à vos goûts avec des recommandations intelligentes basées sur vos habitudes de visionnage.",
    },
    {
      icon: <Sparkles className="w-7 h-7 text-orange-400" />,
      title: "Prix attractif",
      desc: "Des formules d'abonnement flexibles et économiques pour accéder à tout le contenu sans vous ruiner.",
    },
  ];

  return (
    <section id="fonctionnalites" className="relative bg-white">
      {/* ==== Vague violette dégradée en haut ==== */}
      <div className="absolute top-0 left-0 right-0 w-screen overflow-hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="w-full h-[140px] block"
        >
          <defs>
            <linearGradient id="waveGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#612ad0" />
              <stop offset="50%" stopColor="#6d30de" />
              <stop offset="100%" stopColor="#7835e4" />
            </linearGradient>
          </defs>
          <path
            fill="url(#waveGradient)"
            d="M0,64L48,80C96,96,192,128,288,133.3C384,139,480,117,576,106.7C672,96,768,96,864,128C960,160,1056,224,1152,229.3C1248,235,1344,181,1392,154.7L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          ></path>
        </svg>
      </div>

      {/* ==== Contenu principal ==== */}
      <div className="relative z-10 py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
          Pourquoi choisir{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-yellow-500">
      YAYA TOUT TERRAIN
          </span>{" "}
          ?
        </h2>
        <p className="text-gray-500 mb-14 max-w-2xl mx-auto">
          La meilleure expérience de streaming réunie dans une seule application
          pour tous vos appareils.
        </p>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] p-8 hover:shadow-[0_8px_30px_rgba(97,42,208,0.15)] transition duration-300"
            >
              <div className="mx-auto w-14 h-14 flex items-center justify-center rounded-full bg-purple-50 mb-5">
                {f.icon}
              </div>
              <h3 className="text-lg font-semibold text-purple-700 mb-2">
                {f.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <section id="fonctionnalites" className="relative bg-white">
</section>

    </section>
  );
}
