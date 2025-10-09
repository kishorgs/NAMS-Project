import React from "react";
import NAMS_logo_Kannada from "../images/NAMS_logo_Kannada.png"
import NAMS_logo_English from "../images/NAMS_logo_English.png"

export default function Footer() {
  return (
    <footer className="bg-blue-600 text-center mt-auto text-sm font-semibold">
      <div className="flex justify-between items-center space-x-4">
        <img src={NAMS_logo_Kannada} alt="NAMS Logo Kannada" className="h-16 w-16 align-start" />
        <h3 className="text-4xl text-white text-center pb-2">namspro.com</h3>
        <img src={NAMS_logo_English} alt="NAMS Logo English" className="h-16 w-16 align-end" />
      </div>
    </footer>
  );
}
