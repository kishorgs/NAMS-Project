import React from "react";
import IskconLogo from "../images/Iskcon-hubli.png";
import ChaithanyaNGO from "../images/Chaithanya-ngo.jpg";
import ProvistionLogo from "../images/Provision.jpeg";
import SogaliTota from "../images/Sogali-tota.jpeg";
import nams_logo from "../images/NAMS_logo_Kannada.png";

export default function NamsServices() {
  const logos = [IskconLogo, ChaithanyaNGO, ProvistionLogo, SogaliTota];

  return (
    <section className="pt-8 pb-0 px-4 bg-white flex flex-col items-center justify-center text-center">
      <h2 className="text-2xl md:text-2xl font-bold mb-6 text-brown">NAMS SERVICES</h2>

      {/* Center the logos grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 place-items-center mx-auto">
        {logos.map((logo, i) => (
          <img
            key={i}
            src={logo}
            alt={`Partner ${i}`}
            className="max-h-24 w-auto rounded p-2 object-contain transform transition hover:scale-110"
          />
        ))}
      </div>

      {/* Footer logo and name */}
      <div className="flex flex-row sm:flex-row items-center justify-center mt-8 space-y-0 sm:space-y-0 sm:space-x-0">
        <img
          src={nams_logo}
          alt="Footer Logo"
          className="h-32 w-32 md:h-48 md:w-48 lg:h-48 lg:w-48 rounded-full object-cover"
        />
        <h1 className="text-2xl md:text-xl font-extrabold text-brown">NAMS</h1>
      </div>
    </section>
  );
}
