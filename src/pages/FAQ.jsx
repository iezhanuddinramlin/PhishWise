import { AccordionApp } from "../components/ui/card-split-accordion.jsx";
import { motion } from "motion/react";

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

const subtitleVariants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(6px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring', damping: 26, stiffness: 105, delay: 0.95 },
    },
};

    const accordionVariants = {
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

function FAQ () {
    return (
        <>
            <div className="flex justify-between m-20">
                <div className="flex flex-col mx-20 justify-center">
                    <motion.h1 variants={headlineContainerVariants} initial="hidden" animate="show">
                        <motion.span variants={headlineLineVariants} className="block will-change-transform">
                            <h1 className="text-6xl font-extrabold">Frequently Asked Questions</h1>
                        </motion.span>
                    </motion.h1>

                    <motion.p
                    variants={subtitleVariants}
                    initial="hidden"
                    animate="show"
                    className="mt-5 max-w-[400px] text-[14.5px] leading-[1.65] font-normal text-pretty text-white/65 will-change-transform sm:text-[15px] 2xl:max-w-md 2xl:text-lg"
                    >
                        <p className="text-md">Find answers to the most popular questions we get.</p>
                    </motion.p>
                </div>

                <motion.div variants={accordionVariants} initial="hidden" animate="show" className="flex justify-center md:w-1/2">
                    <AccordionApp />
                </motion.div>
            </div>
        </>
    )
}

export default FAQ