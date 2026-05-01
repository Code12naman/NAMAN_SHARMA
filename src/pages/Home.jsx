import Hero from '../components/Hero';
import IntroSection from '../components/IntroSection';
import About from '../components/About';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Services from '../components/Services';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <div className="flex flex-col w-full relative">
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Services />
      <IntroSection />
      <Contact />
    </div>
  );
};

export default Home;
