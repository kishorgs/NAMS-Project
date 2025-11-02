import React, { useState } from "react";
import IskconLogo from "../images/Iskcon-hubli.png";
import ChaithanyaNGO from "../images/Chaithanya-ngo.jpg";
import ProvistionLogo from "../images/Provision.jpeg";
import SogaliTota from "../images/Sogali-tota.jpeg";
import nams_logo from "../images/NAMS_logo_Kannada.png";
import nams_location from "../images/nams locations qr code.png";

export default function NamsServices() {
  const [modalImage, setModalImage] = useState(null);

  const logos = [IskconLogo, ChaithanyaNGO, ProvistionLogo, SogaliTota];

  const openModal = (image) => {
    setModalImage(image);
  };

  const closeModal = () => {
    setModalImage(null);
  };

  return (
    <section className="pt-8 pb-0 px-4 bg-white flex flex-col items-center justify-center text-center">
      <h2 className="text-2xl md:text-2xl font-bold mb-6 text-brown">NAMS SERVICES</h2>

      {/* Center the logos grid */}
      <div className="flex justify-center w-full mt-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6">
          {logos.map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt={`Partner ${i}`}
              className="max-h-24 w-auto rounded p-2 object-contain transform transition hover:scale-110"
            />
          ))}
        </div>
      </div>



      {/* Footer logo and name */}
      <div className="flex flex-row items-center justify-center mt-8 gap-3">
        <img
          src={nams_logo}
          alt="Footer Logo"
          className="h-32 w-32 md:h-48 md:w-48 lg:h-48 lg:w-48 rounded-full object-cover"
        />
        <h1 className="text-2xl md:text-xl font-extrabold text-brown">NAMS</h1>
        <div className="flex flex-col items-center">
          <img
            src={nams_location}
            alt="Location QR Code"
            className="h-16 w-16 md:h-20 md:w-20 object-cover cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => openModal({ src: nams_location, title: "NAMS Locations" })}
          />
          <span className="text-xs text-gray-600 mt-1 font-bold">NAMS Locations</span>
        </div>
      </div>

      {/* Modal */}
      {modalImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <div
            className="relative bg-white rounded-lg p-4 max-w-2xl max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold transition-colors z-10"
            >
              ×
            </button>
            <h3 className="text-xl font-bold text-center mb-4 text-gray-800">
              {modalImage.title}
            </h3>
            <img
              src={modalImage.src}
              alt={modalImage.title}
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
