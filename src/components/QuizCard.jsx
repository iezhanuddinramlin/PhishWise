import { useState, useEffect } from "react"
import BlurText from "./animations/BlurText"
import SpotlightCard from "./ui/SpotlightCard";

const handleAnimationComplete = () => {
  console.log('Animation completed!');
};

function QuizCard ({ question, onNext }) {

    const [selectedAnswer, setSelectedAnswer] = useState(null)

    useEffect(() => {
        if (selectedAnswer !== null) {
            const timer = setTimeout (() => {
                onNext(selectedAnswer === question.answer)
            }, 5000)

            return () => clearTimeout(timer)
        }
    }, [selectedAnswer])

    function answerOptions() {
        return question.options.map((option, index) => {
            return (
                <button key={index} id="answerbuttons" type="button" onClick={() => setSelectedAnswer(index)} className={`bg-[#155EEF] w-full rounded-4xl shadow-xl text-white text-xl font-bold mx-5 p-4 ${index === 0 ? "bg-[#469E21]" : "bg-[#FF5959]"}`}>
                    {option}
                </button>
            )
        })
    }

    function outcomeScreen() {
        return (
            <div className="flex flex-col items-center gap-6">
                        
                        <div className="font-bold">
                        <BlurText
                            text={selectedAnswer === question.answer
                                ? "Correct!"
                                : "Incorrect!"
                            }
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
                        <BlurText
                            text={question.explanation}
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
        )
    }

    return (
        <><SpotlightCard className="rounded-4xl p-10 mx-40 shadow-xl" theme="dark" spotlightColor="#ffffff" intensity={0.15} spotlightSize={240} softness={0.7} shape="circle" borderGlow={0.6} proximity={80} smoothing={0.3} grain={0} ambient={false} flare>
            
                {selectedAnswer === null && (
                    <div>
                        <div className="flex flex-col items-center">
                            <BlurText
                                text="Look closely at the email below. What seems suspicious about it?"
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
                                className="font-extralight text-2xl mb-8"
                                loop={false}
                                loopDelay={2}
                                focusOnHover={false}
                                fromColor="#155eff"
                            />
                            <img className="w-4xl rounded-2xl shadow-xl" src={question.image} alt="Quiz Email" />
                        </div>
                        <div id="answerbuttons" className="flex mt-10">
                            {answerOptions()}
                        </div>
                    </div>
                )}

                {selectedAnswer !== null && outcomeScreen()}
            </SpotlightCard>
        </>
    )
}

export default QuizCard