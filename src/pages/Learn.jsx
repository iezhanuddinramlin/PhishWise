import ArticlesCard from "../components/ArticlesCard.jsx"
import ArgosEmail from "../assets/quiz/Argos_R.jpg"

function Learn () {
    return (
        <>
            <div className="p-8">
                <div className="flex flex-col bg-white/30 backdrop-blur-lg rounded-4xl border border-white/20 shadow-xl p-10 gap-6 mx-30 my-5">
                        <div className="flex">
                            <div className="flex gap-6">
                                <img src={ArgosEmail} className="rounded-xl w-150 h-75 shadow-xl"/>
                            </div>
                            <div className="mx-6">
                                <h2 className="text-4xl font-bold">Can you recognise a suspicious email?</h2>
                                <p className="text-2xl font-extralight">Build you phishing awareness one question at a time.</p>
                            </div>
                        </div>
                </div>
            </div>

            <hr className="my-4 h-px border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 dark:via-neutral-400" />

            <div className="flex flex-col items-center gap-6">
                <div>
                    <h1 className="font-extrabold text-3xl">Latest Articles</h1>
                </div>
                <div className="grid grid-cols-3 gap-6">
                    <ArticlesCard />
                    <ArticlesCard />
                    <ArticlesCard />
                    <ArticlesCard />
                    <ArticlesCard />
                    <ArticlesCard />
                </div>
            </div>
        </>
    )
}

export default Learn