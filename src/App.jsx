import './App.css'
import Hero from './components/Hero.jsx' 
import Navbar from "./components/Navbar/Navbar.jsx"
import Skills from './components/Skills.jsx'
import Portfolio from './components/Portfolio.jsx'
import Number from './components/Number.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <Portfolio />
      <Number />
      <Footer />
    </>
  )
}

export default App
