import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SignatureMenu from "./components/SignatureMenu";
import CateringServices from "./components/CateringServices";
import ChefStory from "./components/ChefStory";
import FoodGallery from "./components/FoodGallery";
import ServiceArea from "./components/ServiceArea";
import FeedbackSection from "./components/FeedbackSection";
import InquirySection from "./components/InquirySection";
import SocialSection from "./components/SocialSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF5E9] text-[#35251F]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SignatureMenu />
        <CateringServices />
        <ChefStory />
        <FoodGallery />
        <ServiceArea />
        <FeedbackSection />
        <InquirySection />
        <SocialSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;