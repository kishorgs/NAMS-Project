import React from "react";
import IskconLogo from "../images/Iskcon-hubli.png";
import ChaithanyaNGO from "../images/Chaithanya-ngo.jpg";
import ProvistionLogo from "../images/Provision.jpeg";
import SogaliTota from "../images/Sogali-tota.jpeg";
import nams_logo from "../images/nams_logo_1.jpg";

export default function NamsServices() {
  const logos = [IskconLogo, ChaithanyaNGO, ProvistionLogo, SogaliTota];

  return (
    <section className="py-8 px-4 bg-white flex flex-col items-center justify-center text-center">
      <h2 className="text-xl md:text-2xl font-bold mb-6">NAMS SERVICES</h2>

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
      <div className="flex flex-col sm:flex-row items-center justify-center mt-8 space-y-3 sm:space-y-0 sm:space-x-4">
        <img
          src={nams_logo}
          alt="Footer Logo"
          className="h-20 w-20 rounded-full"
        />
        <h1 className="text-lg md:text-xl font-extrabold">NAMS</h1>
      </div>
    </section>
  );
}
