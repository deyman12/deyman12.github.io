import { useEffect } from 'react'
import Lenis from 'lenis'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Showcase from './components/Showcase'
import Lab from './components/Lab'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1 })
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      <Header />
      <main>
        <Hero />
        <About />
        <Showcase />
        <Lab />
      </main>
      <Footer />
    </div>
  )
}
