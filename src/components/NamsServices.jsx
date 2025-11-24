import { useState } from "react";
import IskconLogo from "../images/Iskcon-hubli.png";
import ChaithanyaNGO from "../images/Chaithanya-ngo.jpg";
import ProvistionLogo from "../images/Provision.jpeg";
import SogaliTota from "../images/Sogali-tota.jpeg";
import namsLogo from "../images/NAMS_logo_Kannada.png";
import namsLocation from "../images/nams locations qr code.png";
import { IoClose } from "react-icons/io5";

export default function NamsServices() {
  const [modalImage, setModalImage] = useState(null);
  const [flippedCard, setFlippedCard] = useState(null);
  const [serviceModal, setServiceModal] = useState(null);

  const serviceLogos = [
    { src: IskconLogo, name: "ISKCON Hubli", description: "The International Society for Krishna Consciousness (ISKCON), otherwise known as the Hare Krishna movement, includes five hundred major centers, temples and rural communities, nearly one hundred affilated vegetarian restaurants, thousands of namahattas or local meeting groups, a wide variety of community projects, and millions of congregational members worldwide. Although less than fifty years on the global stage, ISKCON has expanded widely since its founding by His Divine Grace A. C. Bhaktivedanta Swami Prabhupāda in New York City in 1966." },
    { src: ChaithanyaNGO, name: "Chaithanya NGO", description: "Non-profit organization working for community development." },
    { src: ProvistionLogo, name: "Provision Services", description: "We are a growing company offering reliable software development and IT services. We also take up freelance projects across multiple domains with a focus on quality and timely delivery. Our team builds custom college projects tailored to academic requirements. We provide creative design solutions including logos, branding, and other graphic works." },
    { src: SogaliTota, name: "Sogali Tota", description: "Traditional agricultural and farming services." }
  ];

  const openModal = (image) => setModalImage(image);
  const closeModal = () => setModalImage(null);

  return (
    <section className="py-4 px-4 md:py-8 bg-gray-50" onClick={() => setFlippedCard(null)}>
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase font-brand text-red-800 mb-2">
            NAMS SERVICES
          </h2>
          <p className="text-gray-600">Our Service Partners</p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 place-items-center mb-12" onClick={(e) => e.stopPropagation()}>
          {serviceLogos.map((service, index) => (
            <div
              key={index}
              className="flip-card w-full h-48 cursor-pointer"
              onClick={() => setFlippedCard(flippedCard === index ? null : index)}
              onMouseEnter={() => setFlippedCard(index)}
              onMouseLeave={() => setFlippedCard(null)}
            >
              <div className={`flip-card-inner ${flippedCard === index ? 'flipped' : ''}`}>
                {/* Front Side - Logo */}
                <div className="flip-card-front bg-white rounded-lg shadow-md border border-gray-200 flex items-center justify-center p-4 overflow-hidden">
                  <img
                    src={service.src}
                    alt={service.name}
                    className="max-h-20 w-full object-contain"
                    loading="lazy"
                  />
                </div>
                
                {/* Back Side - Overlay Content */}
                <div 
                  className="flip-card-back rounded-lg shadow-md border border-gray-200 flex flex-col justify-between p-4 text-white overflow-hidden"
                  style={{ backgroundImage: `url(${service.src})` }}
                >
                  <div className="absolute inset-0 bg-black bg-opacity-70 rounded-lg"></div>
                  <div className="relative z-10 overflow-hidden">
                    <h3 className="text-lg font-bold mb-2 truncate">{service.name}</h3>
                    <p className="text-sm opacity-90 line-clamp-3">{service.description}</p>
                  </div>
                  <button
                    className="relative z-10 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      setServiceModal(service);
                    }}
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Company Footer Section */}
        <div className="bg-white rounded-lg shadow-md p-6 flex flex-col md:flex-row items-center justify-center gap-6">
          <img
            src={namsLogo}
            alt="NAMS Logo"
            className="h-24 w-24 md:h-32 md:w-32 rounded-full object-cover"
          />
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-extrabold font-brand text-green-800">NAMS</h1>
            <p className="text-gray-600 mt-2">Namma sristi - Zero Utilization</p>
          </div>
          <div className="flex flex-col items-center">
            <img
              src={namsLocation}
              alt="Location QR Code"
              className="h-16 w-16 md:h-20 md:w-20 object-cover cursor-pointer hover:opacity-80 hover:scale-105 transition-all rounded border-2 border-green-300"
              onClick={() => openModal({ src: namsLocation, title: "NAMS Locations" })}
            />
            <span className="text-xs text-gray-600 mt-2 font-semibold">NAMS Locations</span>
            <span className="text-[10px] text-gray-500 mt-1">Click to expand</span>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {modalImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-[9999] p-4"
          onClick={closeModal}
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
        >
          <div
            className="relative bg-white rounded-lg p-6 max-w-2xl max-h-[90vh] overflow-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold transition-colors z-10"
            >
              ×
            </button>
            <h3 className="text-xl font-semibold text-center mb-4 text-gray-800">
              {modalImage.title}
            </h3>
            <img
              src={modalImage.src}
              alt={modalImage.title}
              className="w-full h-auto object-contain rounded"
            />
          </div>
        </div>
      )}

      {/* Service Modal */}
      {serviceModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-[9999] p-4"
          onClick={() => setServiceModal(null)}
        >
          <div
            className="relative bg-white rounded-lg p-6 max-w-md w-full shadow-2xl h-96 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4 flex-shrink-0">
              <h3 className="text-xl font-bold text-gray-800">{serviceModal.name}</h3>
              <button
                onClick={() => setServiceModal(null)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <IoClose size={24} />
              </button>
            </div>
            <div className="text-center mb-4 flex-1 overflow-y-auto">
              <img
                src={serviceModal.src}
                alt={serviceModal.name}
                className="max-h-20 w-full object-contain mb-4"
              />
              <p className="text-gray-600">{serviceModal.description}</p>
            </div>
          </div>
        </div>
      )}
      {/* Scoped styles for flip animation */}
      <style jsx>{`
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
}
