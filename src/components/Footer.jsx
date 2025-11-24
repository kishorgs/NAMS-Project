import namsLogoEnglish from "../images/NAMS_logo_English.png";
import { FaFacebook, FaTwitter, FaInstagram, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { APP_CONFIG, LOCATIONS, NAVIGATION_LINKS } from "../constants";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <img src={namsLogoEnglish} alt="NAMS Logo" className="h-16 w-16 mr-3" />
              <div>
                <h2 className="text-2xl font-bold">{APP_CONFIG.NAME}</h2>
                <p className="text-sm text-gray-300">{APP_CONFIG.WEBSITE}</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm mb-4">{APP_CONFIG.FULL_NAME}</p>
            
            {/* Social Media */}
            <div className="flex space-x-4">
              <span className="text-blue-500 transition-colors pointer-events-none opacity-50">
                <FaFacebook size={24} />
              </span>
              <span className="text-blue-400 transition-colors pointer-events-none opacity-50">
                <FaTwitter size={24} />
              </span>
              <span className="text-pink-500 transition-colors pointer-events-none opacity-50">
                <FaInstagram size={24} />
              </span>
              <a href={`https://wa.me/${APP_CONFIG.WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-400 transition-colors">
                <FaWhatsapp size={24} />
              </a>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center">
                <FaPhone className="mr-2 text-blue-400" />
                <span>{APP_CONFIG.PHONE}</span>
              </div>
              <div className="flex items-center">
                <FaEnvelope className="mr-2 text-blue-400" />
                <span>{APP_CONFIG.EMAIL}</span>
              </div>
              <div className="flex items-start">
                <FaMapMarkerAlt className="mr-2 mt-1 text-blue-400" />
                <span>Main Office: Shivamogga, Karnataka, India</span>
              </div>
            </div>
          </div>

          {/* Stock Units */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Locations</h3>
            <div className="space-y-2 text-sm text-gray-300">
              {LOCATIONS.map((location, index) => (
                <p key={index}>• {location}</p>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2 text-sm">
              {NAVIGATION_LINKS.map((link, index) => (
                <a 
                  key={index}
                  href={link.path} 
                  className="block text-gray-300 hover:text-white transition-colors"
                  {...(link.external && { target: "_blank", rel: "noopener noreferrer" })}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>&copy; 2024 {APP_CONFIG.NAME} ({APP_CONFIG.WEBSITE}). All rights reserved. | {APP_CONFIG.FULL_NAME}</p>
        </div>
      </div>
    </footer>
  );
}
