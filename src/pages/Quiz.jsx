import QuizCard from "../components/QuizCard"
import QuizCompletionCard from "../components/QuizCompletionCard.jsx"
import Questions from "../data/Questions.js"
import { useState } from "react"

function Quiz () {

    const [currentQuestion, setCurrentQuestion] = useState(0)

    const [score, setScore] = useState(0)

    function nextQuestion(isCorrect) {

        if (isCorrect) {
            setScore(score + 1)
        }

        setCurrentQuestion(currentQuestion + 1)
    }

    function resetQuiz() {
        setCurrentQuestion(0)
        setScore(0)
    }

    return (
        <>
            {currentQuestion < Questions.length ? (
                <>
                    <div className="bg-white/25 rounded-full mx-10 mt-6 shadow-xl">
                        <div className="bg-[#155EEF] h-2 rounded-full" style={{ width: Questions[currentQuestion].progressbar }}></div>
                    </div>

                    <div className="flex justify-between mx-10">
                        <div className="bg-white/30 backdrop-blur-lg rounded-4xl border border-white/20 shadow-xl p-2 m-6">
                            <p className="font-bold">
                                Question {Questions[currentQuestion].id}/9
                            </p>
                        </div>

                        <div className="bg-white/30 backdrop-blur-lg rounded-4xl border border-white/20 shadow-xl p-2 m-6">
                            <p className={`font-bold ${Questions[currentQuestion].colourcode}`}>
                                {Questions[currentQuestion].level}
                            </p>
                        </div>
                    </div>

                    <QuizCard question={Questions[currentQuestion]} onNext={nextQuestion} key={currentQuestion} />
                </>
            ) : (
                <QuizCompletionCard score={score} totalQuestions={Questions.length} resetQuiz={resetQuiz} />
            )}
        </>
    )
}

export default Quiz