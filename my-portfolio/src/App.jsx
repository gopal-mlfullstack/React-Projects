import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollAnimation from "./components/ScrollAnimation";

function App() {
  return (
    <div>
      <Header />
      <Hero />

      <ScrollAnimation>
        <About />
      </ScrollAnimation>

      <ScrollAnimation>
        <Projects />
      </ScrollAnimation>

      <ScrollAnimation>
        <Contact />
      </ScrollAnimation>

      <ScrollAnimation>
        <Footer />
      </ScrollAnimation>
    </div>
  );
}

export default App;
