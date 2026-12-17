import { createPortal } from "react-dom";
import { useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import { Art } from "./Art";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Pipeline } from "./Pipeline";
import { About, Education, Skills, Experience } from "./Sections";
import { Projects } from "./Projects";
import { Footer } from "./Footer";
import { Weather } from "./Weather";
import { mountGuide } from "./guide";
import { mountTour } from "./tour";
function App() {
  useLayoutEffect(mountGuide, []);
  useLayoutEffect(mountTour, []);
  return (
    <>
      <Art />
      <Header />
      <main>
        <section
          id="intro"
          aria-label="About Yash and the interactive CI/CD pipeline"
        >
          <div className="wrap">
            <Hero />
            <Pipeline />
          </div>
        </section>
        <About />
        <Education />
        <Projects />
        <Skills />
        <Experience />
      </main>
      <Footer />
      {createPortal(
        <div className="pixel-note" id="floatHint" hidden aria-hidden="true">
          <svg className="bot" viewBox="0 0 240 224">
            <use href="#pixel" />
          </svg>
          <div>
            <strong>Pixel</strong>
            <span></span>
          </div>
        </div>,
        document.body,
      )}
      <Weather />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
