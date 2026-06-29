'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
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
      <Hero />
      <About />
      <PracticeAreas />
      <Differentials />
      <Testimonials />
      <Contact />
      <Footer />
    </HomeContainer>
  );
};

export default Home;
