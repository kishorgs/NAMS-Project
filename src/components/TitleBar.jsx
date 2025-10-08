import React from "react";

export default function TitleBar() {
  return (
    <div className="bg-gray-600 text-white py-3 overflow-hidden">
      <div className="whitespace-nowrap animate-marquee font-brand text-sm md:text-base">
        NAMS (Namma Sristi All In One) — 2nd Cross, Sheshadripuram, Shimoga, PIN 577201
      </div>

      {/* Custom animation style */}
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }

          .animate-marquee {
            display: inline-block;
            animation: marquee 15s linear infinite;
          }
        `}
      </style>
    </div>
  );
}
