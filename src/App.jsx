import { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import StarBackground from './components/StarBackground';

function App() {
  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // standard easing
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen text-white flex flex-col w-full selection:bg-accent selection:text-white" style={{ background: '#020008' }}>
      {/* Global star field — fixed behind all content */}
      <StarBackground />
      {/* All content sits above z-0 canvas */}
      <div className="relative z-10 flex flex-col w-full">
        <Navbar />
        <main className="flex-grow w-full">
          <Home />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
