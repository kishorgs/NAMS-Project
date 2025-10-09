import React from "react";
import keeremadiLogo from "../images/Keeremadi-logo.jpeg";
import keramruth from "../images/Keramruth-logo.webp";
import NOFHLogo from "../images/NOFH_logo.png";
import RFPO from "../images/Ripponpet_FPO.jpeg";
import swadeshiDishaHerbs from "../images/Swadeshi-Disha_herbs.webp";
import swadeshiDishaLogo from "../images/Swadeshi-Disha_logo.webp";
import swadeshiDishaNutriFoods from "../images/swadeshi-disha-nutrifoods.webp";
import DXNLogo from "../images/DXN_LOGO.png";
import aavishjia from "../images/Aavishjia-Logo.png";
import nams_logo from "../images/NAMS_logo_English.png";

export default function PartnersGrid() {
  const logos = [
    keeremadiLogo,
    keramruth,
    swadeshiDishaHerbs,
    swadeshiDishaLogo,
    swadeshiDishaNutriFoods,
    NOFHLogo,
    RFPO,
    DXNLogo,
    aavishjia,
  ];

  return (
  <section className="py-2 px-4 md:py-8 bg-white">
  <header className="mx-auto mb-8 px-4 flex flex-col md:flex-row items-center md:justify-between text-center relative">
    <div className="flex items-center mb-4 md:mb-0 md:absolute md:left-4 w-full md:w-auto h-32 md:h-40 lg:h-48">
    <img
      src={nams_logo}
      alt="NAMS Logo"
      className="h-24 w-24 md:h-32 md:w-32 lg:h-24 lg:w-24 rounded-full object-cover"
    />
    <h1 className="text-2xl font-bold font-brand text-brown ml-4">NAMS</h1>
  </div>

  {/* Center Title */}
  <div className="flex-1 flex justify-center">
    <div>
      <h2 className="text-2xl md:text-2xl font-extrabold uppercase font-brand text-brown">
        NAMS BRANDS
      </h2>
    </div>
  </div>
</header>



  {/* Partners Grid */}
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mx-auto place-items-center lg:py-10">
    {logos.map((logo, i) => (
      <img
        key={i}
        src={logo}
        alt={`Partner ${i + 1}`}
        className="max-h-28 w-auto rounded p-2 object-contain transition-transform duration-300 hover:scale-110"
        loading="lazy"
      />
    ))}
  </div>
</section>

  );
}
