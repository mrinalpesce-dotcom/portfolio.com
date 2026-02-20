import React from 'react';
import IntroAnimation from "./component/IntroAnimation";
import Navbar from "./component/Navbar";
import BackToTop from "./component/BackToTop";
import Home from "./section/Home";
import About from "./section/About";
import Skills from "./section/Skills";
import Projects from "./section/Projects";
import Experience from "./section/Experience";
import Testimonials from "./section/Testimonials";
import Contact from "./section/Contact";
import Footer from "./section/Footer";

const App = () => {
    return (
        <div>
            <IntroAnimation />
            <Navbar />
            <Home />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Testimonials />
            <Contact />
            <Footer />
            <BackToTop />
        </div>
    );
};

export default App;