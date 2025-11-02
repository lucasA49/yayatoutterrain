// src/composants/Footer.jsx
import React from "react";
import { Zap, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-gradient-to-b from-[#f3eaff] to-[#ebe4ff] py-24 text-center relative">
      <div className="max-w-3xl mx-auto px-6">
        {/* === Titre principal === */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-purple-700 mb-4">
          Rejoignez notre communauté
        </h2>
        <p className="text-gray-600 mb-10">
          Découvrez des contenus exclusifs, participez à nos événements et
          suivez nos actualités en temps réel
        </p>

        {/* === Boutons === */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-10">
          <a
            href="https://snapchat.com/t/0S9wiSfx"
            className="flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-8 py-3 rounded-xl shadow-md transition-all duration-300 w-full sm:w-auto"
          >
            <Zap className="w-5 h-5" />
            Ajouter sur Snapchat
          </a>

          <a
            href="https://wa.me/33624444791?text=Bonjour,%20je%20souhaite%20plus%20d'informations%20!"
            className="flex items-center justify-center gap-2 border border-purple-500 hover:bg-purple-50 text-purple-700 font-medium px-8 py-3 rounded-xl transition-all duration-300 w-full sm:w-auto"
          >
            <MessageCircle className="w-5 h-5" />
            Nous contacter sur WhatsApp
          </a>
        </div>

        {/* === Statistiques === */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-sm text-gray-600 mb-8">
          <p className="flex items-center gap-2">
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            5.0k utilisateurs actifs
          </p>
          <p className="flex items-center gap-2">
            <span className="w-3 h-3 bg-blue-400 rounded-full"></span>
            Mis à jour quotidiennement
          </p>
        </div>

        {/* === Copyright === */}
        <p className="text-gray-400 text-xs mt-8">© 2025 YAYA TOUT TERRAIN</p>
      </div>
    </footer>
  );
}
