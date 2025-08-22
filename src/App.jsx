import { useEffect } from 'react'
import AOS from 'aos'
import { useSEO } from './hooks/useSEO'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Pricing from './components/Pricing'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

function App() {
  // SEO optimization
  useSEO({
    title: "Virendra Buggy Rental - Explore Nusa Lembongan with Premium Buggy Adventures",
    description: "Discover Nusa Lembongan's hidden paradise with Virendra Buggy. Professional 4-6 seater buggy rentals with experienced drivers. Book your adventure today via WhatsApp!",
    keywords: "buggy rental, nusa lembongan, bali buggy, adventure tours, island exploration, buggy hire, nusa lembongan tours, bali adventure, jungutbatu buggy",
    image: "/src/assets/images/hero-image.png",
    url: "https://virendrabuggy.com/"
  });

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100
    })
  }, [])

  return (
    <div className="App overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Pricing />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App