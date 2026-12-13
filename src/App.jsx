import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Learn from "./pages/Learn"
import IndividualArticle from "./pages/IndividualArticle"
import Quiz from "./pages/Quiz"
import FAQ from "./pages/FAQ"
import About from "./pages/About"
import { Routes, Route } from "react-router-dom"
import { Matrix } from "@/components/ui/matrix";
import './App.css'

function App () {
  return (
    <>
      <div className="relative isolate flex flex-col min-h-screen bg-[#050816] text-white">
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

            <div className="relative z-10 flex flex-col flex-1">
              <Navbar />

              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/learn" element={<Learn />} />
                  <Route path="/individual-article/:slug" element={<IndividualArticle />} />
                  <Route path="/quiz" element={<Quiz />} />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/about" element={<About />} />
                </Routes>
              </main>

              <Footer />
            </div>

        </div>
    </>
  )
}

export default App