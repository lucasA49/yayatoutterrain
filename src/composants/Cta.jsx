
import { Tv, Film, Ticket, Monitor, MessageCircle } from "lucide-react";

export default function Cta() {
  const infos = [
    {
      icon: <Tv className="w-6 h-6 text-purple-600" />,
      text: "+11 450 chaînes TV",
    },
    {
      icon: <Film className="w-6 h-6 text-purple-600" />,
      text: "+67 400 films",
    },
    {
      icon: <Ticket className="w-6 h-6 text-purple-600" />,
      text: "+10 800 séries",
    },
    {
      icon: <Monitor className="w-6 h-6 text-purple-600" />,
      text: "Fonctionne sur smart TV",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50 flex justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-10 md:p-14 max-w-5xl w-full text-center">
        {/* === Titre principal === */}
        <h2 className="text-2xl md:text-3xl font-extrabold text-purple-700 mb-10">
          LA CLÉ HDMI EST TRANSPORTABLE DANS LE MONDE ENTIER ET FONCTIONNE EN
          WIFI
        </h2>

        {/* === Icônes d'infos === */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {infos.map((item, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-xl py-6 flex flex-col items-center justify-center shadow-sm hover:shadow-md transition-all"
            >
              <div className="bg-purple-100 p-3 rounded-full mb-3">
                {item.icon}
              </div>
              <p className="text-gray-800 font-medium">{item.text}</p>
            </div>
          ))}
        </div>

        {/* === Contact === */}
        <div className="mb-8">
          <p className="text-lg font-semibold text-gray-800 mb-2">CONTACT :</p>
          <p className="text-sm md:text-base">
            <span className="font-bold text-yellow-500">SNAPCHAT:</span>{" "}
            <span className="text-gray-700">Yayattr75new</span>{" "}
            <span className="font-bold text-green-600 ml-4">WHATSAPP:</span>{" "}
            <span className="text-gray-800 font-semibold">
              +33 6 24 44 47 91
            </span>
          </p>
        </div>
<button
  onClick={() =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }
  className="flex items-center justify-center gap-2 mx-auto bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-6 py-3 rounded-lg shadow-md transition-all duration-300"
>
  <MessageCircle className="w-5 h-5" />
  Contacter un conseiller
</button>

      </div>
    </section>
  );
}
