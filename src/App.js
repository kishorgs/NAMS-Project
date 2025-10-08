import React from "react";
import TitleBar from "./components/TitleBar";
import MenuBar from "./components/MenuBar";
import PartnersGrid from "./components/PartnersGrid";
import Footer from "./components/Footer";
import NamsServices from "./components/NamsServices";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      <TitleBar />
      <MenuBar />
      <main className="flex-grow">
        <PartnersGrid />
        <NamsServices />
      </main>
      <Footer />
    </div>
  );
}

export default App;
