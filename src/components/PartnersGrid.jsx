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
import nams_logo from "../images/nams_logo_1.jpg";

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
    <section className="py-2 px-4 md:py-8">
      {/* Header Section */}
      <header className="relative mx-auto mb-8 px-4 flex flex-col md:flex-row items-center justify-center text-center">
        {/* Logo + Text */}
        <div className="flex items-center space-x-4 mb-4 md:mb-0 md:absolute md:left-0 md:top-1/2 md:-translate-y-1/2 md:justify-start justify-center">
          <img
            src={nams_logo}
            alt="NAMS Logo"
            className="h-20 w-20 rounded-full object-cover"
          />
          <h1 className="text-2xl font-bold font-brand">NAMS</h1>
        </div>

        {/* Center Title */}
        <h2 className="text-xl md:text-2xl font-extrabold uppercase font-brand">
          NAMS BRANDS
        </h2>
      </header>

      {/* Partners Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mx-auto place-items-center">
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
