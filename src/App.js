import { Routes, Route } from "react-router-dom";
import TitleBar from "./components/TitleBar";
import MenuBar from "./components/MenuBar";
import PartnersGrid from "./components/PartnersGrid";
import Footer from "./components/Footer";
import NamsServices from "./components/NamsServices";
import UserForm from "./components/UserForm";
import InfoPage from "./components/InfoPage";
import ScrollToTopButton from "./components/ui/ScrollToTopButton";
import { useScrollToTop } from "./hooks/useScrollToTop";

function App() {
  const { showScrollTop, scrollToTop } = useScrollToTop();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      <TitleBar />
      <MenuBar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={
            <>
              <PartnersGrid />
              <NamsServices />
            </>
          } />
          <Route path="/join" element={<UserForm />} />
          <Route path="/info-page" element={<InfoPage />} />
        </Routes>
      </main>
      <Footer />
      
      <ScrollToTopButton onClick={scrollToTop} show={showScrollTop} />
    </div>
  );
}

export default App;
