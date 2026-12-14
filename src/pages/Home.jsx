import ArgosEmail from "../assets/quiz/Argos_R.jpg"
import SpotlightCard from '../components/ui/SpotlightCard'
import HeroSection from "../components/Hero.jsx"
import SpecularButton from "../components/ui/SpecularButton"
import { Pattern } from "../components/ExploreArticlesCarousel"
import { Link } from "react-router-dom"
import { motion } from "motion/react";

const secondVariants = {
    hidden: { opacity: 0, y: 16, scale: 0.93 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', damping: 22, stiffness: 120, delay: 1.35 },
    },
  };

function Home () {
    return (
        <>

            <div className="w-full px-20">
              <HeroSection />
            </div>

            <motion.div variants={secondVariants} initial="hidden" animate="show">
                <div className="mx-20">
                    <SpotlightCard
                    theme="dark"
                    spotlightColor="#ffffff"
                    intensity={0.15}
                    spotlightSize={240}
                    softness={0.7}
                    shape="circle"
                    borderGlow={0.6}
                    proximity={80}
                    smoothing={0.3}
                    grain={0}
                    ambient={false}
                    flare
                    >
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col items-center">
                            <h1 className="text-3xl font-bold">Test Your Knowledge!</h1>
                            <h2 className="text-lg font-light text-white/65">Compare your progress with other users on the leaderboard.</h2>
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

                        <div className="w-full">
                            <Link to="/quiz" className="block w-full">
                                <SpecularButton
                                    size="lg"
                                    radius={18}
                                    tint="#155eff"
                                    tintOpacity={0.4}
                                    textColor="#ffffff"
                                    lineColor="#155eff"
                                    baseColor="#155eff"
                                    intensity={1}
                                    idleIntensity={0.35}
                                    shineSize={10}
                                    shineFade={34}
                                    thickness={1.2}
                                    glow={1}
                                    followMouse
                                    proximity={250}
                                    onClick={() => console.log('clicked')} 
                                    className="w-full"
                                >
                                Get Started
                                </SpecularButton>
                            </Link>
                        </div>
                    </div>
                    </SpotlightCard>
                </div>
            </motion.div>

            <hr className="my-12 h-px border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 dark:via-neutral-400" />

            <div className="flex justify-center gap-20 items-center">
                <div>
                    <Pattern />
                </div>

                <div className="flex flex-col items-center text-left gap-6">
                    <h1 className="text-left text-6xl font-bold">Explore our Articles</h1>
                    <h2 className=" text-left text-lg font-light text-white/60">Read informative guides to learn more about phishing and online safety.</h2>
                </div>
            </div>
        </>
    )
}

export default Home