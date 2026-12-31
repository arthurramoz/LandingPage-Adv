import Home from '@/components/Pages/Home/Home';

const HomePage = () => {
  const currentYear = new Date().getFullYear();

  return <Home currentYear={currentYear} />;
};

export default HomePage;
