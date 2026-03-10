import './App.css'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import Experiences from './Components/Experiences/Experiences'
import Footer from './Components/Footer/Footer'
import FooterNavbar from './Components/FooterNavbar/FooterNavbar'
import Header from './Components/Header/Header'
import Navbar from './Components/Navbar/Navbar'
import Projects from './Components/Projects/Projects'
import Skills from './Components/Skills/Skills'

function App() {

  return (
    <>
      <div className="app">

        <Navbar/>
        <Header/>
        <About/>
        <Skills />
        <Projects/>
        <Experiences />
        <Contact/>
        <Footer />
        <FooterNavbar />
        

      </div>
    </>
  )
}

export default App
