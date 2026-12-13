import Trophy from "../assets/quiz/trophy.png"
import { Link } from "react-router-dom"
import DonutScore from "./ui/donut-chart.jsx"
import BlurText from "./animations/BlurText"
import SpotlightCard from "./ui/SpotlightCard"
import { motion } from "motion/react"

const secondVariants = {
    hidden: { opacity: 0, y: 16, scale: 0.93 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', damping: 22, stiffness: 120, delay: 1.35 },
    },
  };

const handleAnimationComplete = () => {
  console.log('Animation completed!');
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
            return "Great job! You demonstrated great understanding of phishing tactics and able to recognise them with confidence.";
        } else if (score >= 4 && score <= 6) {
            return "You performance was satisfactory.";
        } else if (score >= 7 && score <= 9) {
            return "WOW!";
        }
    }

    return (
        <>
            <div className="flex flex-col items-center gap-6">

                <img src={Trophy} className="size-50 mt-6" />

                <div className="">
                    <h1 className="font-extrabold text-4xl text-center">
                        Your Final Score: {score}/{totalQuestions} 
                    </h1>
                </div>

                <SpotlightCard className="rounded-4xl p-10 mx-40 shadow-xl" theme="dark" spotlightColor="#ffffff" intensity={0.15} spotlightSize={240} softness={0.7} shape="circle" borderGlow={0.6} proximity={80} smoothing={0.3} grain={0} ambient={false} flare>
                    <div className="relative flex items-center justify-center">
                        <div className="p-6">
                            <DonutScore size={160} progress={Math.round((score / totalQuestions) * 100 )} gap={20} showValue />

                            <p className="">{Math.round((score / totalQuestions) * 100)}%</p>
                        </div>

                        <div className="h-[250px] min-h-[1em] w-px self-stretch bg-gradient-to-tr from-transparent via-neutral-500 to-transparent opacity-25 dark:via-neutral-400"></div>

                        <div className="flex flex-col items-center gap-6 p-6">
                            <BlurText
                                text={displayUserLevel(score)}
                                effect="tilt"
                                animateBy="letters"
                                direction="bottom"
                                staggerFrom="start"
                                trigger="view"
                                delay={10}
                                stepDuration={0.45}
                                blur={8}
                                distance={40}
                                onAnimationComplete={handleAnimationComplete}
                                className="text-2xl mb-8"
                                loop={false}
                                loopDelay={2}
                                focusOnHover={false}
                                fromColor="#155eff"
                            />
                            <BlurText
                                text={displayUserDescription(score)}
                                effect="tilt"
                                animateBy="letters"
                                direction="bottom"
                                staggerFrom="start"
                                trigger="view"
                                delay={10}
                                stepDuration={0.45}
                                blur={8}
                                distance={40}
                                onAnimationComplete={handleAnimationComplete}
                                className="text-2xl mb-8"
                                loop={false}
                                loopDelay={2}
                                focusOnHover={false}
                                fromColor="#155eff"
                            />
                        </div>

                        <div className="h-[250px] min-h-[1em] w-px self-stretch bg-gradient-to-tr from-transparent via-neutral-500 to-transparent opacity-25 dark:via-neutral-400"></div>

                        <div className="p-6">
                            <h2 className="text-center">Questions Breakdown:</h2>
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