import React from "react";

export default function TitleBar() {
  return (
    <div className="bg-aliceBlue text-white py-3 overflow-hidden">
      <div className="marquee-container">
        <div className="marquee-content font-brand text-lg md:text-base font-bold">
          Stock units / Outlets : Kunnur , Hubli - 581193 | Rayapur , Hubli-Dharwad road - 580009 | Seshadripuram , Shimoga - 577201 | Athradi, Manipal Udupi - 576102 | Nagasandra, Bangalore - 560073
        </div>
        <div className="marquee-content font-brand text-lg md:text-base font-bold">
          Stock units / Outlets : Kunnur , Hubli - 581193 | Rayapur , Hubli-Dharwad road - 580009 | Seshadripuram , Shimoga - 577201 | Athradi, Manipal Udupi - 576102 | Nagasandra, Bangalore - 560073
        </div>
      </div>

      {/* Custom animation style */}
      <style>
        {`
          .marquee-container {
            display: flex;
            width: 100%;
            overflow: hidden;
          }

          .marquee-content {
            display: inline-block;
            white-space: nowrap;
            padding-right: 2rem;
            animation: marquee 30s linear infinite;
            will-change: transform;
          }

          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-100%); }
          }

          /* Improved performance for mobile */
          @media (prefers-reduced-motion: reduce) {
            .marquee-content {
              animation-play-state: paused;
            }
          }
        `}
      </style>
    </div>
  );
}
