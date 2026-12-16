import Trophy from "../assets/quiz/trophy.png"
import { Link } from "react-router-dom"
import DonutScore from "./ui/donut-chart.jsx"
import SpotlightCard from "./ui/SpotlightCard"
import { motion } from "motion/react"

const titleVariants = {
    hidden: { opacity: 0, y: 16, scale: 0.93 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', damping: 22, stiffness: 120, delay: 0.2 },
    },
  };

const secondVariants = {
    hidden: { opacity: 0, y: 16, scale: 0.93 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', damping: 22, stiffness: 120, delay: 0.4 },
    },
  };

function QuizCompletionCard ({ score, totalQuestions, resetQuiz }) {

    const displayUserLevel = (score) => {
        if (score <= 3) {
            return "Beginner";
        } else if (score >= 4 && score <= 6) {
            return "Amateur";
        } else if (score >= 7 && score <=9) {
            return "Expert";
        }
    }

    const displayUserDescription = (score) => {
        if (score <= 3) {
            return "You are within the baseline of understanding basic phishing tactics and would need to put in more work.";
        } else if (score >= 4 && score <= 6) {
            return "Great job! You are able to recognise most phishing tactics, but would still require improvements in recognising more complex ones. Keep practicing!";
        } else if (score >= 7 && score <= 9) {
            return "Brilliant! You demonstrated great understanding of phishing tactics and able to recognise them with confidence.";
        }
    }

    return (
        <>
            <div className="flex flex-col items-center gap-6">

                <motion.div variants={titleVariants} initial="hidden" animate="show" className="flex flex-col items-center gap-4">
                    <img src={Trophy} className="size-50 mt-6 text-center" />

                    <div className="">
                        <h1 className="font-extrabold text-4xl text-center">
                            Your Final Score: {score}/{totalQuestions} 
                        </h1>
                    </div>
                </motion.div>

                <SpotlightCard className="rounded-4xl p-10 mx-40 shadow-xl" theme="dark" spotlightColor="#ffffff" intensity={0.15} spotlightSize={240} softness={0.7} shape="circle" borderGlow={0.6} proximity={80} smoothing={0.3} grain={0} ambient={false} flare>
                    <div className="relative flex items-center justify-center">
                        <div className="flex flex-col items-center gap-6">
                            <div className="mx-10">
                                <DonutScore size={160} progress={Math.round((score / totalQuestions) * 100 )} gap={20} showValue />
                            </div>
                            <div className="text-center">
                                <p className="text-4xl font-bold">{Math.round((score / totalQuestions) * 100)}%</p>
                            </div>
                        </div>

                        <div className="h-[250px] min-h-[1em] w-px self-stretch bg-gradient-to-tr from-transparent via-neutral-500 to-transparent opacity-25 dark:via-neutral-400"></div>

                        <div className="flex flex-col items-center gap-10 p-6">
                            <motion.div variants={secondVariants} initial="hidden" animate="show">
                                
                                <h1 className={`text-4xl font-bold ${
                                    displayUserLevel(score) === "Beginner"
                                        ? "text-green-500"
                                        : displayUserLevel(score) === "Amateur"
                                        ? "text-yellow-400"
                                        : "text-red-500"
                                }`}>
                                    {displayUserLevel(score)}
                                </h1>

                            </motion.div>

                            <motion.div variants={titleVariants} initial="hidden" animate="show">
                                <h2 className="text-xl font-normal">{displayUserDescription(score)}</h2>
                            </motion.div>
                        </div>
                        
                    </div>
                </SpotlightCard>

                <div className="flex gap-10">
                        <button type="button" onClick={resetQuiz} className="bg-[#155EEF] rounded-4xl text-white font-light p-4 px-8 shadow-xl">Try Again</button>
                    <Link to="/">
                        <button type="button" className="rounded-4xl text-white font-light p-4 outline-white outline outline-solid shadow-xl">Back to Home</button>
                    </Link>   
                </div> 

            </div>
        </>
    )
}

export default QuizCompletionCard