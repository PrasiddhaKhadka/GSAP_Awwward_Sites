import Navbar from "./components/Navbar"
import HeroSection from "./sections/Herosection"
import { ScrollTrigger } from "gsap/all"
import gsap from "gsap"
import MessageSection from "./sections/Messagesection"


gsap.registerPlugin(ScrollTrigger)

function App() {

  return (
    <div>
      <Navbar />
      <HeroSection />
      <MessageSection />
      <div className="border border-red-800 h-dvh"></div>
    </div>
  )
}

export default App
