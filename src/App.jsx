import { ThemeProvider } from "./context/ThemeContext";
import CursorEffect from "./components/CursorEffect";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <ThemeProvider>
      {/* Custom cursor (desktop only) */}
      <CursorEffect />

      {/* Noise texture overlay */}
      <div className="noise" />

      {/* Sticky navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </ThemeProvider>
  );
}
