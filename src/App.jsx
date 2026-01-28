import { Navbar } from "./components/Navbar";
import { Hero } from "./components/sections/Hero";
import { Skills } from "./components/sections/Skills";
import { Projects } from "./components/sections/Projects";
import { Contact } from "./components/sections/Contact";
import { Footer } from "./components/Footer";
import { ScrollProgress } from "./components/ui/ScrollProgress";
import { CustomCursor } from "./components/ui/CustomCursor";
import { ParticleBackground } from "./components/ui/ParticleBackground";
import { GradientOrbs } from "./components/ui/GradientOrbs";

import { SEO } from "./components/ui/SEO";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary">
      <SEO
        title="Muhammad Rehan | Android Developer"
        description="Portfolio of Muhammad Rehan, an Android Developer specializing in Kotlin, Jetpack Compose, and Modern Android Development."
      />
      <ScrollProgress />
      <CustomCursor />
      <GradientOrbs />
      <ParticleBackground />
      <Navbar />
      <Hero />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
