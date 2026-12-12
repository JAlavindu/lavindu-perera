import { Toaster } from "@/components/ui/sonner";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Leadership from "./components/Leadership";
import Education from "./components/Education";
import ContactMe from "./components/ContactMe";
import BackToTop from "./components/BackToTop";

function App() {
  return (
    <div className="overflow-x-hidden w-full">
      <NavBar />

      <Hero />
      <AboutMe />
      <Experience />
      <Projects />
      <Leadership />
      <Education />
      <ContactMe />

      <BackToTop />
      <Toaster />
    </div>
  );
}

export default App;
