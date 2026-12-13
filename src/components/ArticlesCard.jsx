import TrophyLogo from "../assets/quiz/trophy.png"
import { motion } from "motion/react"

const firstVariants = {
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
      transition: { type: 'spring', damping: 22, stiffness: 120, delay: 0.5 },
    },
  };

function ArticlesCard () {
    return (
        <>
        <motion.div variants={secondVariants} initial="hidden" animate="show">
            <div className="p-8">
                <div className="bg-white/30 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl p-6 gap-6">
                    <img src={TrophyLogo} />
                    <div>
                        <h3 className="text-black font-bold">Article Title</h3>
                        <p className="text-black/80">Article Description</p>
                    </div>
                </div>
            </div>
        </motion.div>
        </>
    )
}

export default ArticlesCard