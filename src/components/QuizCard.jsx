import { useState, useEffect } from "react"

function QuizCard ({ question, onNext }) {

    const [selectedAnswer, setSelectedAnswer] = useState(null)

    useEffect(() => {
        if (selectedAnswer !== null) {
            const timer = setTimeout (() => {
                onNext(selectedAnswer === question.answer)
            }, 3000)

            return () => clearTimeout(timer)
        }
    }, [selectedAnswer])

    function answerOptions() {
        return question.options.map((option, index) => {
            return (
                <button key={index} id="answerbuttons" type="button" onClick={() => setSelectedAnswer(index)} className={`bg-[#155EEF] rounded-4xl shadow-xl text-white font-light mx-5 p-4 ${index === 0 ? "bg-[#469E21]" : "bg-[#FF5959]"}`}>
                    {option}
                </button>
            )
        })
    }

    function outcomeScreen() {
        return (
            <div className="flex flex-col items-center gap-6">
                        <h2 className="font-bold text-3xl">
                            {selectedAnswer === question.answer
                                ? "Correct!"
                                : "Incorrect!"
                            }
                        </h2>

                        <p className="font-extralight text-lg">{question.explanation}</p>
                    </div>
        )
    }

    return (
        <>
            <div className="bg-[#2F578C] rounded-4xl p-10 mx-40 shadow-xl">
                {selectedAnswer === null && (
                    <div>
                        <div className="flex flex-col items-center gap-6">
                            <h1 className="font-extralight text-2xl">Look closely at the email below. What seems suspicious about it?</h1>

                            <img className="w-4xl rounded-2xl shadow-xl" src={question.image} alt="Quiz Email" />
                        </div>
                        <div id="answerbuttons" className="mt-5">
                            {answerOptions()}
                        </div>
                    </div>
                )}

                {selectedAnswer !== null && outcomeScreen()}
            </div>
        </>
    )
}

export default QuizCard