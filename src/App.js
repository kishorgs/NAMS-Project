import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import TitleBar from "./components/TitleBar";
import MenuBar from "./components/MenuBar";
import PartnersGrid from "./components/PartnersGrid";
import Footer from "./components/Footer";
import NamsServices from "./components/NamsServices";
import UserForm from "./components/UserForm";
import InfoPage from "./components/InfoPage";

function App() {
  return (
    <Routes>
      <Route
        path="/join"
        element={<UserForm />}
      />

      {/* Redirect legacy /login path to /join */}
      <Route path="/login" element={<Navigate to="/join" replace />} />

  {/* About / info page */}
  <Route path="/info-page" element={<InfoPage />} />

      <Route
        path="/"
        element={
          <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
            <TitleBar />
            <MenuBar />
            <main className="flex-grow">
              <PartnersGrid />
              <NamsServices />
            </main>
            <Footer />
          </div>
        }
      />
    </Routes>
  );
}

export default App;
