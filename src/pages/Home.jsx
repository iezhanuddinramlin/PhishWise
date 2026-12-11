import ComputerLogo from "../assets/ComputerLogo.png"
import ArgosEmail from "../assets/quiz/Argos_R.jpg"
import { Link } from "react-router-dom"

function Home () {
    return (
        <>
            <div id="hero">
                <div className="flex flex-col gap-6">
                    <h1 className="text-3xl font-bold">Learn how to efficiently spot Phishing Emails.</h1>
                    <p className="font-light">Identify current trend in phishing email scams based on popular tactics done by cybercriminals online.</p>
                    <div className="flex gap-10">
                        <Link to="/learn">
                            <button type="button" className="bg-[#155EEF] rounded-4xl text-white font-light p-4">Get started <svg class="get-started-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> <path d="M5 12h14" /> <path d="m12 5 7 7-7 7" /></svg></button>
                        </Link>
                        <Link to="/quiz">
                            <button type="button" onClick={() => alert("Hi")} className="rounded-4xl text-white font-light p-4 outline-white outline outline-solid">How it works</button>
                        </Link>   
                    </div>             
                </div>
                <img src={ComputerLogo} alt="Computer Phishing Logo" />
            </div>

            <div className="p-8">
                <div className="flex flex-col bg-white/30 backdrop-blur-lg rounded-4xl border border-white/20 shadow-xl p-10 gap-6">
                    <div className="flex flex-col items-center">
                        <h1 className="text-3xl font-bold">Test Your Knowledge!</h1>
                        <h2 className="text-lg font-light">Compare your progress with other users on the leaderboard.</h2>
                    </div>
                    <div className="flex bg-gradient-to-r from-[#3869A9] to-[#155EEF] rounded-xl">
                        <div>
                            <img src={ArgosEmail} className="rounded-xl w-150 h-75"/>
                        </div>
                        <div className="flex flex-col p-6 gap-6">
                            <div className="flex gap-6">
                                <div className="bg-white/30 backdrop-blur-lg rounded-4xl border border-white/20 shadow-xl p-4">
                                    <p>Questions 1/10</p>
                                </div>
                                <div className="bg-white/30 backdrop-blur-lg rounded-4xl border border-white/20 shadow-xl p-4">
                                    <p className="text-[#01C43F]">● Beginner</p>
                                </div>
                            </div>
                            <h2 className="text-2xl font-medium">Can you recognise a suspicious email?</h2>
                            <p className="text-2xl font-extralight">Build you phishing awareness one question at a time.</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-stretch">
                        <button className="bg-gradient-to-r from-[#3869A9] to-[#155EEF] rounded-xl p-2">
                            Start Quiz ~
                        </button>
                    </div>  
                </div>
            </div>

            <hr className="my-12 h-px border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 dark:via-neutral-400" />

            <div>
                <div className="flex flex-col items-center">
                    <h1 className="text-3xl font-bold">Explore our Articles</h1>
                    <h2 className="text-lg font-light">Read informative guides to learn more about phishing and online safety.</h2>
                </div>
            </div>
        </>
    )
}

export default Home