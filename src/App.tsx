import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhatIsOche from "./components/WhatIsOche";
import FeaturesGrid from "./components/FeaturesGrid";
import ScreenshotGallery from "./components/ScreenshotGallery";
import BetaProgram from "./components/BetaProgram";
import BetaSignupForm from "./components/BetaSignupForm";
import Roadmap from "./components/Roadmap";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-oche-bg">
      <Navbar />
      <main>
        <Hero />
        <WhatIsOche />
        <FeaturesGrid />
        <ScreenshotGallery />
        <BetaProgram />
        <BetaSignupForm />
        <Roadmap />
      </main>
      <Footer />
    </div>
  );
}
