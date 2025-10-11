import React from 'react';
import { useNavigate } from 'react-router-dom';
import relations_diagram from "../images/Relations flow.jpeg";
import automation_diagram from "../images/Automation flow.jpeg";

export default function InfoPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-white text-gray-800">
      <div className="max-w-4xl mx-auto p-8">
        <div className="flex items-center gap-4 mb-3">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors duration-200 shadow-sm"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back
          </button>
          
          <h1 className="text-4xl font-extrabold text-blue-800">
            About NAMS
          </h1>
        </div>

        <h2 className="text-xl text-blue-600 mb-6 font-semibold">
          namma sristi — Zero Utilization
        </h2>

        <div className="space-y-6 text-gray-700">
          {/* Vision Section */}
          <div className="bg-blue-50 p-5 rounded-lg border-l-4 border-blue-600">
            <h3 className="text-lg font-bold text-blue-800 mb-2">Vision</h3>
            <p className="leading-relaxed">
              To establish itself as a trustworthy institution preferred by grower members for the sale of their food products and other produce.
            </p>
          </div>

          {/* Mission Section */}
          <div className="bg-green-50 p-5 rounded-lg border-l-4 border-green-600">
            <h3 className="text-lg font-bold text-green-800 mb-2">Mission</h3>
            <p className="leading-relaxed">
              To set up and operationalize a grading and packing unit for the members to sell their produce at remunerative prices.
            </p>
          </div>

          {/* Objectives Section */}
          <div className="bg-purple-50 p-5 rounded-lg border-l-4 border-purple-600">
            <h3 className="text-lg font-bold text-purple-800 mb-3">Objectives</h3>
            <ul className="space-y-3 list-none">
              <li className="flex items-start">
                <span className="text-purple-600 mr-3 text-xl">•</span>
                <span className="leading-relaxed">
                  Procuring food products and other produce grown by member cultivators and, if necessary, from other growers on an agency basis or on outright purchase basis.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-3 text-xl">•</span>
                <span className="leading-relaxed">
                  To enable aggregation and value addition to the product to realize better market prices for the benefit of members.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-3 text-xl">•</span>
                <span className="leading-relaxed">
                  Providing sale of food products and other produce grown by member cultivators and to advance loans to members on the pledge of goods.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Images Section */}
        <div className="flex flex-col items-center gap-6 mt-8">
          <img
            src={relations_diagram}
            alt="NAMS Description 1"
            className="w-full h-auto rounded-lg shadow-lg object-cover"
          />
          <img
            src={automation_diagram}
            alt="NAMS Description 2"
            className="w-full h-auto rounded-lg shadow-lg object-cover"
          />
        </div>
      </div>
    </div>
  );
}
