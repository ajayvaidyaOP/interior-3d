import { useEffect } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import Process from "./components/Process";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppWidget from "./components/WhatsAppWidget";

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.12,
      smoothWheel: true,
      syncTouch: false,
      autoToggle: true,
      respectReducedMotion: true,
      stopInertiaOnNavigate: true,
      anchors: { offset: -100, duration: 1.05 },
    });
    return () => lenis.destroy();
  }, []);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.4 });

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative min-h-screen overflow-x-clip bg-noir font-body text-ivory antialiased">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-bronze via-gold to-gold-2"
        style={{ scaleX: progress }}
      />
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Marquee />
        <About />
        <Portfolio />
        <Services />
        <Process />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
    </MotionConfig>
  );
}
