import { motion } from "motion/react"
import ProfileCard from "@/components/ui/ProfileCard"
import PhishWiseLogo from "../assets/P.png"
import TeamMembers from "../data/TeamMembers.js";

const headlineContainerVariants = {
hidden: { opacity: 0 },
show: {
    opacity: 1,
    transition: { staggerChildren: 0.16, delayChildren: 0.35 },
},
};

const headlineLineVariants = {
hidden: { opacity: 0, y: 52, filter: 'blur(18px)' },
show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', damping: 28, stiffness: 78, mass: 1.3 },
},
};

const logoVariants = {
hidden: { opacity: 0, y: 50},
show: {
    opacity: 1,
    y: 0,
    transition: {
    type: 'spring',
    damping: 28,
    stiffness: 78,
    delay: 0.6,
    },
},
};

const subtitleVariants = {
hidden: { opacity: 0, y: 20, filter: 'blur(6px)' },
show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', damping: 26, stiffness: 105, delay: 0.95 },
},
};

function About () {
    return (
        <>
            <div className="relative w-full px-20 overflow-hidden antialiased selection:bg-white/20 selection:text-white">
        
                {/* ── Main hero content ─────────────────────────────────────────────────
                    Left-aligned, sits roughly in the upper-left third of the viewport */}
                <main className="flex flex-1 flex-col justify-between px-6 pt-14 pb-10 sm:px-8 sm:pt-16 md:px-12 lg:px-14 lg:pt-20">
                  
                  <div className="flex flex-col items-center gap-10 md:flex-row md:justify-between">
                  {/* Upper content — headline, subtitle, CTA */}
                  <div className="flex max-w-3xl flex-col items-start">
                    {/* Headline — two lines, each animates independently */}
                    <motion.h1
                      variants={headlineContainerVariants}
                      initial="hidden"
                      animate="show"
                      className="text-[2.75rem] leading-[1.06] font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[3.5rem] md:text-[4rem] lg:text-[4.5rem] 2xl:text-[7rem]"
                    >
                      <motion.span
                        variants={headlineLineVariants}
                        className="block will-change-transform"
                      >
                        About Us
                      </motion.span>
                    </motion.h1>
        
                    {/* Subtitle */}
                    <motion.p
                      variants={subtitleVariants}
                      initial="hidden"
                      animate="show"
                      className="mt-5 max-w-[400px] text-[14.5px] leading-[1.65] font-normal text-pretty text-white/65 will-change-transform sm:text-[15px] 2xl:max-w-md 2xl:text-lg"
                    >
                      At PhishWise, we champion privacy and security protection in the online space through educating users to identify phishing tactics and raise awareness regarding concerns around digital security, privacy and ethics.
                    </motion.p>
        
                  </div>
        
                  <motion.div
                    variants={logoVariants}
                    initial="hidden"
                    animate="show"
                    className="flex justify-center md:w-1/2"
                  >
                    <img src={PhishWiseLogo} alt="PhishWise Logo" className="w-full max-w-md object-contain rounded-4xl" />
                  </motion.div>
        
                  </div>

                  <hr className="my-12 h-px border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 dark:via-neutral-400" />

                  <div className="flex flex-col justify-center gap-6">
                    <div className="flex flex-col items-center">
                        <h1 className="text-3xl font-bold">Meet the Team</h1>
                        <h2 className="text-lg font-light">The brain, the mastermind and the people behind PhishWise.</h2>
                    </div>
                  
                    <div className="flex flex-wrap justify-center gap-20">
                      {TeamMembers.map((member) => (
                        <ProfileCard
                        key={member.id}
                        name={member.name}
                        title={member.title}
                        handle={member.handle}
                        status={member.status}
                        contactText="Contact"
                        avatarUrl={member.avatarUrl}
                        iconUrl="/assets/demo/iconpattern.png"
                        holo={0.8}
                        glare={0.5}
                        tiltStrength={12}
                        parallax={8}
                        radius={16}
                        enableTilt
                        intro
                        showUserInfo
                        enableMobileTilt={false}
                        theme="dark"
                        onContactClick={() => console.log('Contact clicked')}
                        />
                      ))}
                    </div>
                  </div>
            
                </main>
              </div>
        </>
    )
}

export default About