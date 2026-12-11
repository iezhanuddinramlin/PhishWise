import TrophyLogo from "../assets/quiz/trophy.png"

function ArticlesCard () {
    return (
        <>
            <div className="p-8">
                <div className="bg-white/30 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl p-6 gap-6">
                    <img src={TrophyLogo} />
                    <div>
                        <h3 className="text-black font-bold">Article Title</h3>
                        <p className="text-black/80">Article Description</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ArticlesCard