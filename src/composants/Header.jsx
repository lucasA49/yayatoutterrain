// src/composants/Header.jsx
import React from "react";
import { Link } from "react-scroll";
import { MessageCircle } from "lucide-react";

export default function Header() {
  const linkClass =
    "cursor-pointer text-white font-medium transition-colors duration-300 hover:text-yellow-400";

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-[#612ad0] to-[#7835e4] shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        {/* === Logo === */}
        <div className="flex items-center gap-2 cursor-pointer">
          {/* <div className="bg-yellow-400 text-black font-bold rounded-full w-7 h-7 flex items-center justify-center">
            S
          </div> */}
          <span className="text-white font-semibold text-xl">
            YAYA<span className="text-yellow-400"> Tout Terrain</span>
          </span>
        </div>

        {/* === Liens de navigation === */}
        <nav className="hidden md:flex items-center gap-10 text-sm">
          <Link
            to="fonctionnalites"
            smooth={true}
            duration={700}
            offset={-90}
            className={linkClass}
          >
            Fonctionnalités
          </Link>

          <Link
            to="contenu"
            smooth={true}
            duration={700}
            offset={-90}
            className={linkClass}
          >
            Contenu
          </Link>

          <Link
            to="abonnements"
            smooth={true}
            duration={700}
            offset={-90}
            className={linkClass}
          >
            Abonnements
          </Link>

          <Link
            to="faq"
            smooth={true}
            duration={700}
            offset={-90}
            className={linkClass}
          >
            FAQ
          </Link>
        </nav>

        {/* === Bouton contact === */}
        <Link
          to="contact"
          smooth={true}
          duration={700}
          offset={-90}
          className="hidden md:flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-medium px-4 py-2 rounded-full shadow transition duration-300 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          Nous contacter
        </Link>
      </div>
    </header>
  );
}
