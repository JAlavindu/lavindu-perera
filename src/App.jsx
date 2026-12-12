import { MotionConfig } from "motion/react";
import { Toaster } from "@/components/ui/sonner";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Leadership from "./components/Leadership";
import Education from "./components/Education";
import ContactMe from "./components/ContactMe";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import SmoothScroll from "./components/SmoothScroll";
import ProjectDrawerProvider from "./components/ProjectDrawerProvider";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <ProjectDrawerProvider>
          <div className="overflow-x-hidden w-full">
            <a href="#main-content" className="skip-link">
              Skip to content
            </a>
            <NavBar />

            <Hero />
            <main id="main-content" tabIndex={-1} className="outline-none">
              <AboutMe />
              <Experience />
              <Projects />
              <Leadership />
              <Education />
              <ContactMe />
            </main>
            <Footer />

            <BackToTop />
            <Toaster />
          </div>
        </ProjectDrawerProvider>
      </SmoothScroll>
    </MotionConfig>
  );
}

export default App;
