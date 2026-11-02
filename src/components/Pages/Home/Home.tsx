'use client';

import Footer from '@/components/Footer/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp/FloatingWhatsApp';
import Header from '@/components/Header/Header';
import About from './sections/About/About';
import Contact from './sections/Contact/Contact';
import Differentials from './sections/Differentials/Differentials';
import Faq from './sections/Faq/Faq';
import Hero from './sections/Hero/Hero';
import PracticeAreas from './sections/PracticeAreas/PracticeAreas';
import Testimonials from './sections/Testimonials/Testimonials';

const Home = () => (
  <>
    <Header />
    <main id="conteudo-principal">
      <Hero />
      <About />
      <PracticeAreas />
      <Differentials />
      <Testimonials />
      <Faq />
      <Contact />
    </main>
    <Footer />
    <FloatingWhatsApp />
  </>
);

export default Home;
