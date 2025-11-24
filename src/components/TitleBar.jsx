

export default function TitleBar() {
  return (
    <div className="bg-gradient-to-r from-green-100 to-blue-100 text-green-800 py-3 overflow-hidden">
      <div className="marquee-container">
        <div className="marquee-content font-brand text-sm md:text-base font-semibold">
          Stock units / Outlets : Kunnur , Hubli - 581193 | ISKCON Temple, Rayapur , Hubli-Dharwad road - 580009 | Seshadripuram , Shimoga - 577201 | ISKCON Temple, Vinobha Nagara Police chowki, Shimoga - 577204 | Athradi, Manipal Udupi - 576102 | Nagasandra, Bangalore - 560073
        </div>
        <div className="marquee-content font-brand text-sm md:text-base font-semibold">
          Stock units / Outlets : Kunnur , Hubli - 581193 | ISKCON Temple, Rayapur , Hubli-Dharwad road - 580009 | Seshadripuram , Shimoga - 577201 | ISKCON Temple, Vinobha Nagara Police chowki, Shimoga - 577204 | Athradi, Manipal Udupi - 576102 | Nagasandra, Bangalore - 560073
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
            padding-right: 8rem;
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
