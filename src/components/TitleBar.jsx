import React from "react";

export default function TitleBar() {
  return (
    <div className="bg-aliceBlue text-white py-3 overflow-hidden">
      <div className="whitespace-nowrap animate-marquee font-brand text-lg md:text-base font-bold">
       Stock units / Outlets : Kunnur , Hubli - 581193 | Rayapur , Hubli-Dharwad road - 580009 | Seshadripuram , Shimoga - 577201 | Athradi, Manipal Udupi - 576102 | Nagasandra, Bangalore - 560073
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
            animation: marquee 45s linear infinite;
          }
        `}
      </style>
    </div>
  );
}
