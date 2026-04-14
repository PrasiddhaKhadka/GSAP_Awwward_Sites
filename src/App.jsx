import Navbar from "./components/Navbar"
import HeroSection from "./sections/Herosection"
import { ScrollTrigger } from "gsap/all"
import gsap from "gsap"
import MessageSection from "./sections/Messagesection"
import FlavorSection from "./sections/Flavorsection"


gsap.registerPlugin(ScrollTrigger)

function App() {

  return (
    <div>
      <Navbar />
      <HeroSection />
      <MessageSection />
      <FlavorSection />
    </div>
  )
}

export default App
