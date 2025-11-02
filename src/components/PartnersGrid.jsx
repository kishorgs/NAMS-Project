import React, { useState } from "react";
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
import nams_location from "../images/nams locations qr code.png";
import nams_payment from "../images/qr.139131034338640137sbi_page-0001.jpg";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";

export default function PartnersGrid() {
  const [modalImage, setModalImage] = useState(null);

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

  const openModal = (image) => setModalImage(image);
  const closeModal = () => setModalImage(null);

  return (
    <section className="py-2 px-4 md:py-8 bg-white">
      <header className="mx-auto mb-8 px-4 flex flex-col md:flex-row items-center md:justify-between relative">
        {/* Left Side: NAMS Logo + Text + Location QR */}
        <div className="flex items-center gap-3 mb-4 md:mb-0">
          <img
            src={nams_logo}
            alt="NAMS Logo"
            className="h-16 w-16 md:h-20 md:w-20 rounded-full object-cover"
          />
          <h1 className="text-2xl font-bold font-brand text-brown">NAMS</h1>
          <div className="flex flex-col items-center">
            <img
              src={nams_location}
              alt="Location QR Code"
              className="h-16 w-16 md:h-20 md:w-20 object-cover cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() =>
                openModal({ src: nams_location, title: "NAMS Locations" })
              }
            />
            <span className="text-xs text-gray-600 mt-1 font-bold">
              NAMS Locations
            </span>
          </div>
        </div>

        {/* Right Side: Payment QR */}
        <div className="flex items-center mt-4 md:mt-0">
          <div className="flex flex-col items-center">
            <img
              src={nams_payment}
              alt="Payment QR Code"
              className="h-24 w-16 md:h-20 md:w-20 object-cover cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() =>
                openModal({ src: nams_payment, title: "Scan to Pay NAMS" })
              }
            />
            <span className="text-xs text-gray-600 mt-1 font-bold">
              Scan to Pay
            </span>
          </div>
        </div>
      </header>

      <button
          className="mt-4 mb-4 px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white text-sm md:text-base font-semibold rounded-full shadow-md
                    hover:from-blue-600 hover:to-blue-800 hover:shadow-2xl hover:scale-110 transition-all duration-300
                    flex items-center gap-2 justify-center mx-auto"
          onClick={() => window.open("https://vyaparapp.in/store/nammasristiallinone2", "_blank", "noopener,noreferrer")}
        >
          Shop Online
          <MdKeyboardDoubleArrowRight className="h-5 w-5 animate-bounce-horizontal" />
        </button>


      {/* Center Title */}
      <div className="flex-1 flex justify-center">
        <div>
          <h2 className="text-2xl md:text-2xl font-extrabold uppercase font-brand text-brown">
            NAMS BRANDS
          </h2>
        </div>
      </div>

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
            <h2 className="text-2xl font-bold text-center mb-4 text-gray-800">
              {modalImage.title}
            </h2>
            <img
              src={modalImage.src}
              alt={modalImage.title}
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      )}

      {/* Scoped styles for horizontal bounce */}
      <style jsx>{`
        @keyframes bounce-horizontal {
          0%,
          100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(5px);
          }
        }

        .animate-bounce-horizontal {
          animation: bounce-horizontal 1s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
