import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Learn from "./pages/Learn"
import Quiz from "./pages/Quiz"
import FAQ from "./pages/FAQ"
import About from "./pages/About"
import { Routes, Route } from "react-router-dom"
import { Matrix } from "@/components/ui/matrix";
import './App.css'

function App () {
  return (
    <>
      <div className="relative isolate min-h-screen bg-[#050816] text-white">
            <Matrix
              className="fixed inset-0 z-0 bg-[#050816]"
              fallback="#050816"
              clearing={1}
              color="#155eff"
              density={0.72}
              glyphs="01"
              headColor="#f0f9ff"
              intensity={2}
              opacity={0.35}
              shuffle={0.8}
              size={15}
              trail={0.7}
            />

            <div className="relative z-10">
              <Navbar />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/learn" element={<Learn />} />
                <Route path="/quiz" element={<Quiz />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/about" element={<About />} />
              </Routes>
              <Footer />
            </div>

        </div>
    </>
  )
}

export default App