import React, { useState } from "react";
import { MessageCircle } from "lucide-react";

export default function Hero() {
  // === Liste des films ===
  const movies = [
    {
      title: "Stranger Things",
      platform: "Netflix",
      genre: "Série • Science-Fiction",
      duration: "50 min",
      rating: "4.8",
      img: "/strangerthings.jpg",
      mini:
        "/strangerthings.jpg",
    },
    {
      title: "La Casa de Papel",
      platform: "Netflix",
      genre: "Série •Thriller",
      duration: "45 min",
      rating: "4.6",
      img: "/casadepapel.jpg",
      mini:
        "/casadepapel.jpg",
    },
    {
      title: "Top Gun: Maverick",
      platform: "Canal+",
      genre: "Film • Action • ",
      duration: "2h 10min",
      rating: "4.9",
      img: "/topgun.jpg",
      mini:
        "/topgun.jpg",
    },
    {
      title: "The Boys",
      platform: "Prime",
      genre: "Série • Action •",
      duration: "55 min",
      rating: "4.7",
      img: "/theboys.jpg",
      mini:
        "/theboys.jpg",
    },
  ];

  const [selectedMovie, setSelectedMovie] = useState(movies[0]);

  return (
    <section className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-12 lg:px-20 py-24 bg-gradient-to-br from-[#612ad0] via-[#6d30de] to-[#7835e4] text-white overflow-hidden">
      {/* ==== GAUCHE ==== */}
      <div className="flex-1 max-w-xl z-10">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
          <span className="text-yellow-400">YAYA TOUT TERRAIN</span>
          <br />
          TOUT LE DIVERTISSEMENT
          <br />
          <span className="text-yellow-400">EN UN CLIC</span>
        </h1>

        <p className="text-gray-200 mb-6 leading-relaxed">
          Accédez à toutes vos plateformes préférées au meilleur prix. <br />
          Films, séries, sports, tout y est.
        </p>

<button
  onClick={() =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }
  className="flex items-center justify-center gap-2 mx-auto bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-6 py-3 rounded-lg shadow-md transition-all duration-300"
>
  <MessageCircle className="w-5 h-5" />
                  Discuter avec un conseiller
</button>
      </div>

      {/* ==== DROITE INTERACTIVE ==== */}
      <div className="relative flex-1 flex justify-center md:justify-end mt-16 md:mt-0 z-10">
        <div className="bg-[#1c1a2b] rounded-2xl p-4 md:p-6 w-[320px] md:w-[400px] shadow-2xl transition-all duration-500">
          <div className="flex justify-between items-center mb-3">
            <p className="text-gray-400 text-sm flex items-center gap-2">
              <span className="text-yellow-400 text-lg">↗</span>
              Populaire aujourd’hui
            </p>
            <div className="flex gap-1">
              <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
              <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
            </div>
          </div>

          {/* === Image principale === */}
          <div className="rounded-xl overflow-hidden mb-3">
            <img
              src={selectedMovie.img}
              alt={selectedMovie.title}
              className="w-full h-[200px] object-cover transition-all duration-500"
            />
          </div>

          {/* === Infos du film === */}
          <div className="text-left">
            <span className="text-yellow-400 text-xs uppercase mb-1 block">
              {selectedMovie.platform}
            </span>
            <h3 className="text-lg font-semibold mb-1">{selectedMovie.title}</h3>
            <p className="text-gray-400 text-sm mb-1">
              {selectedMovie.genre} • {selectedMovie.duration}
            </p>
            <p className="text-yellow-400 text-sm font-medium">
              ⭐ {selectedMovie.rating}
            </p>
          </div>

          {/* === Miniatures cliquables === */}
          <div className="flex gap-3 mt-5">
            {movies.map((movie, index) => (
              <img
                key={index}
                src={movie.mini}
                alt={movie.title}
                onClick={() => setSelectedMovie(movie)}
                className={`w-16 h-10 rounded-md object-cover cursor-pointer transition-all duration-300 ${
                  selectedMovie.title === movie.title
                    ? "ring-2 ring-yellow-400 scale-105"
                    : "opacity-80 hover:opacity-100"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

 
    </section>
  );
}
