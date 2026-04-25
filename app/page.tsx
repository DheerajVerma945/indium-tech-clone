import Navbar from '@/components/sections/Navbar';
import HeroScroll from '@/components/sections/HeroScroll';
import Services from '@/components/sections/Services';
import About from '@/components/sections/About';
import ContactForm from '@/components/sections/ContactForm';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroScroll />
      <Services />
      <About />
      <ContactForm />
      <Footer />
    </main>
  );
}
