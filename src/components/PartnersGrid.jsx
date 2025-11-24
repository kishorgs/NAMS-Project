import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "./ui/Modal";
import { PARTNERS_DATA } from "../data/partners";
import { APP_CONFIG } from "../constants";
import { openExternalLink, stopPropagation } from "../utils";
import namsLogo from "../images/NAMS_logo_English.png";
import namsLocation from "../images/nams locations qr code.png";
import namsPayment from "../images/namsprosbi (2)_page-0001-1.jpg";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";

const PartnersGrid = () => {
  const [modalImage, setModalImage] = useState(null);
  const [flippedCard, setFlippedCard] = useState(null);
  const [companyModal, setCompanyModal] = useState(null);
  const navigate = useNavigate();

  const openModal = (image) => setModalImage(image);
  const closeModal = () => setModalImage(null);

  return (
    <section className="py-4 px-4 md:py-8 bg-white" onClick={() => setFlippedCard(null)}>
      <div className="max-w-7xl mx-auto">
        {/* Company Header */}
        <header className="mb-8 flex flex-col md:flex-row items-center md:justify-between">
          {/* Brand Section */}
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <img
              src={namsLogo}
              alt="NAMS Logo"
              className="h-16 w-16 md:h-20 md:w-20 rounded-full object-cover cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => navigate('/info-page')}
            />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold font-brand text-red-800">{APP_CONFIG.NAME}</h1>
              <p className="text-sm text-blue-600">{APP_CONFIG.WEBSITE}</p>
            </div>
          </div>

          {/* QR Codes Section */}
          <div className="flex items-center gap-6 md:gap-6 justify-between md:justify-start w-full md:w-auto">
            {/* Location QR */}
            <div className="flex flex-col items-center">
              <img
                src={namsLocation}
                alt="Location QR Code"
                className="h-16 w-16 md:h-20 md:w-20 object-cover cursor-pointer hover:opacity-80 hover:scale-105 transition-all rounded border-2 border-green-300"
                onClick={() => openModal({ src: namsLocation, title: "NAMS Locations" })}
              />
              <a
                href={APP_CONFIG.MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs mt-2 px-3 py-1 rounded-full text-white font-semibold hover:bg-green-600 transition bg-green-500"
              >
                Locations
              </a>
              <span className="text-[10px] text-gray-500 mt-1">Click to expand</span>
            </div>

            {/* Payment QR */}
            <div className="flex flex-col items-center">
              <img
                src={namsPayment}
                alt="Payment QR Code"
                className="h-16 w-16 md:h-20 md:w-20 object-cover cursor-pointer hover:opacity-80 hover:scale-105 transition-all rounded border-2 border-blue-300"
                onClick={() => openModal({ src: namsPayment, title: "Scan to Pay NAMS" })}
              />
              <span className="text-xs text-gray-600 mt-2 font-semibold text-center">
                Pay Now
              </span>
              <span className="text-[10px] text-gray-500 mt-1">Click to expand</span>
            </div>
          </div>
        </header>

        {/* Action Button */}
        <div className="text-center mb-8">
          <button
            className="px-8 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-full shadow-lg hover:from-green-700 hover:to-blue-700 hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto"
            onClick={() => openExternalLink(APP_CONFIG.SHOP_URL)}
          >
            Shop Online
            <MdKeyboardDoubleArrowRight className="h-5 w-5 animate-bounce-horizontal" />
          </button>
        </div>

        {/* Section Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase font-brand text-red-800 mb-2">
            NAMS BRANDS
          </h2>
          <p className="text-gray-600">Our Trusted Partners</p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 place-items-center" onClick={stopPropagation}>
          {PARTNERS_DATA.map((partner, index) => (
            <div
              key={partner.id}
              className="flip-card w-full h-48 cursor-pointer"
              onClick={() => setFlippedCard(flippedCard === index ? null : index)}
              onMouseEnter={() => setFlippedCard(index)}
              onMouseLeave={() => setFlippedCard(null)}
            >
              <div className={`flip-card-inner ${flippedCard === index ? 'flipped' : ''}`}>
                {/* Front Side - Logo */}
                <div className="flip-card-front bg-white rounded-lg shadow-md border border-gray-200 flex items-center justify-center p-4 overflow-hidden">
                  <img
                    src={partner.src}
                    alt={partner.name}
                    className="max-h-20 w-full object-contain"
                    loading="lazy"
                  />
                </div>
                
                {/* Back Side - Overlay Content */}
                <div 
                  className="flip-card-back rounded-lg shadow-md border border-gray-200 flex flex-col justify-between p-4 text-white overflow-hidden"
                  style={{ backgroundImage: `url(${partner.src})` }}
                >
                  <div className="absolute inset-0 bg-black bg-opacity-70 rounded-lg"></div>
                  <div className="relative z-10 overflow-hidden">
                    <h3 className="text-lg font-bold mb-2 truncate">{partner.name}</h3>
                    <p className="text-sm opacity-90 line-clamp-3">{partner.description}</p>
                  </div>
                  <button
                    className="relative z-10 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors"
                    onClick={(e) => {
                      stopPropagation(e);
                      setCompanyModal(partner);
                    }}
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      <Modal
        isOpen={!!modalImage}
        onClose={closeModal}
        title={modalImage?.title}
        className="max-w-2xl max-h-[90vh] overflow-auto"
      >
        {modalImage && (
          <img
            src={modalImage.src}
            alt={modalImage.title}
            className="w-full h-auto object-contain rounded"
          />
        )}
      </Modal>

      {/* Company Modal */}
      <Modal
        isOpen={!!companyModal}
        onClose={() => setCompanyModal(null)}
        title={companyModal?.name}
        className="max-w-md w-full h-96 flex flex-col"
      >
        {companyModal && (
          <div className="text-center flex-1 overflow-y-auto">
            <img
              src={companyModal.src}
              alt={companyModal.name}
              className="max-h-20 w-full object-contain mb-4"
            />
            <p className="text-gray-600">{companyModal.description}</p>
          </div>
        )}
      </Modal>

      {/* Scoped styles */}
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

        .flip-card {
          perspective: 1000px;
        }

        .flip-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          text-align: center;
          transition: transform 0.6s;
          transform-style: preserve-3d;
        }

        .flip-card-inner.flipped {
          transform: rotateY(180deg);
        }

        .flip-card-front, .flip-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          background-size: cover;
          background-position: center;
        }

        .flip-card-back {
          transform: rotateY(180deg);
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default PartnersGrid;