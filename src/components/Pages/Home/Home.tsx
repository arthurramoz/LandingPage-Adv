'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp/FloatingWhatsApp';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import PracticeAreas from './sections/PracticeAreas/PracticeAreas';
import Differentials from './sections/Differentials/Differentials';
import Testimonials from './sections/Testimonials/Testimonials';
import Contact from './sections/Contact/Contact';
import { HomeContainer } from './styles';

const Home = () => {
  return (
    <HomeContainer>
      <Header />
      <main id="conteudo-principal">
        <Hero />
        <About />
        <PracticeAreas />
        <Differentials />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </HomeContainer>
  );
};

export default Home;
