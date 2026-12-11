import logo from "../assets/P.png"
import FooterDecor from "../assets/FooterDecor.svg"
import { Link } from "react-router-dom"

function Footer () {
    return (
        <>
            <div id="navbar" className="mt-6">
                <ul className="flex items-center gap-20 list-none p-4"> 
                    <li className="flex gap-6 items-center">
                        <Link to="/">
                            <img src={logo} alt="PhishWise logo" className="w-12 h-12 object-contain radius-6 rounded-lg"/>
                        </Link>
                        <Link to="/">
                            <h1 className="text-2xl font-semibold inline-block bg-gradient-to-r from-[#FFFFFF] to-[#B3B3B3] bg-clip-text text-transparent">PhishWise</h1>
                        </Link>
                    </li>
                    <li className="font-extralight"><Link to="/">Home</Link></li>
                    <li className="font-extralight"><Link to="/learn">Learn</Link></li>
                    <li className="font-extralight"><Link to="/quiz">Quiz</Link></li>
                    <li className="font-extralight"><Link to="/faq">FAQ</Link></li>
                    <li className="font-extralight"><Link to="/about">About</Link></li>
                </ul>
            </div>
            <div className="text-center text-sm mt-6 pt-4">
                <p>@ 2026 PhishWise. All Rights Reserved.</p>
                <img src={FooterDecor} alt="Footer Decor" className="w-screen text-center text-sm mt-6 pt-4"/>
            </div>
        </>
    )
}

export default Footer