'use client';

import { useState } from 'react';
import FloatingWhatsApp from '@/components/FloatingWhatsApp/FloatingWhatsApp';
import Footer from '@/components/Footer/Footer';
import Header from '@/components/Header/Header';
import About from './sections/About/About';
import Areas from './sections/Areas/Areas';
import Contact from './sections/Contact/Contact';
import Faq from './sections/Faq/Faq';
import Opening from './sections/Opening/Opening';

interface HomeProps {
  currentYear: number;
}

const Home = ({ currentYear }: HomeProps) => {
  const [chosenArea, setChosenArea] = useState('');

  return (
    <>
      <Header />
      <main id="conteudo-principal" tabIndex={-1}>
        <Opening />
        <Areas onChooseArea={setChosenArea} />
        <About />
        <Faq />
        <Contact chosenArea={chosenArea} />
      </main>
      <Footer currentYear={currentYear} />
      <FloatingWhatsApp />
    </>
  );
};

export default Home;
