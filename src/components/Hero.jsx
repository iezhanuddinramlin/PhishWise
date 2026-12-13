import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import ShiningButton from "./ui/shining-button.jsx"
import ComputerLogo from "../assets/ComputerLogo.png"

export default function Hero37() {
  // Nav: drops from top with blur — settles fast so it doesn't steal focus
  const navVariants = {
    hidden: { opacity: 0, y: -20, filter: 'blur(8px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring', damping: 22, stiffness: 180, delay: 0.05 },
    },
  };

  // Background glow: fade + very subtle scale reveal
  const bgGlowVariants = {
    hidden: { opacity: 0, scale: 1.06 },
    show: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0 },
    },
  };

  // Headline container: staggers each line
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

  // CTA button: scale + fade after subtitle
  const ctaVariants = {
    hidden: { opacity: 0, y: 16, scale: 0.93 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', damping: 22, stiffness: 120, delay: 1.18 },
    },
  };

  // Stats container: staggers each stat
  const statsContainerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 1.4 },
    },
  };

  // Each stat: rises from bottom with blur
  const statItemVariants = {
    hidden: { opacity: 0, y: 22, filter: 'blur(7px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring', damping: 24, stiffness: 100 },
    },
  };

  // Right tagline (bottom-right): fades in last
  const taglineVariants = {
    hidden: { opacity: 0, x: 18, filter: 'blur(5px)' },
    show: {
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring', damping: 24, stiffness: 100, delay: 1.6 },
    },
  };

  return (
    <>
    <div className="relative w-full overflow-hidden antialiased selection:bg-white/20 selection:text-white">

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
              className="text-[2.75rem] leading-[1.06] font-normal tracking-[-0.025em] text-balance text-white sm:text-[3.5rem] md:text-[4rem] lg:text-[4.5rem] 2xl:text-[7rem]"
            >
              <motion.span
                variants={headlineLineVariants}
                className="block will-change-transform"
              >
                Learn to spot
              </motion.span>
              <motion.span
                variants={headlineLineVariants}
                className="block font-bold will-change-transform"
              >
                Phishing Emails.
              </motion.span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={subtitleVariants}
              initial="hidden"
              animate="show"
              className="mt-5 max-w-[400px] text-[14.5px] leading-[1.65] font-normal text-pretty text-white/65 will-change-transform sm:text-[15px] 2xl:max-w-md 2xl:text-lg"
            >
              Identify current trend in phishing email scams based on popular tactics done by cybercriminals online.
            </motion.p>

            {/* CTA button — white filled, dark text, arrow icon */}
            <motion.div
              variants={ctaVariants}
              initial="hidden"
              animate="show"
              className="mt-8 will-change-transform"
            >
              <div className="group flex min-h-[44px] items-center gap-2.5 rounded-[5px] py-2.5 pr-4 pl-5 text-[14.5px] font-medium tracking-[-0.005em] text-white transition-[transform,background-color,box-shadow] duration-150 ease-out hover:shadow-[0_2px_6px_rgba(0,0,0,0.30),0_8px_24px_rgba(0,0,0,0.22)] active:scale-[0.96] 2xl:text-lg">
                <ShiningButton />
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={logoVariants}
            initial="hidden"
            animate="show"
            className="flex justify-center md:w-1/2"
          >
            <img src={ComputerLogo} alt="Computer Logo" className="w-full max-w-md object-contain" />
          </motion.div>

          </div>

        </main>
      </div>
    </>
  );
}
