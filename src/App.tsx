import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StorySection } from './components/StorySection';
import { ChefSpecialtiesSection } from './components/ChefSpecialtiesSection';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { ReservationSection } from './components/ReservationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F2E8] text-[#20201D]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StorySection />
        <ChefSpecialtiesSection />
        <MenuSection />
        <GallerySection />
        <ReservationSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
