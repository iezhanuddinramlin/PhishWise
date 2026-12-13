import ArticlesCard from "../components/ArticlesCard";
import Articles from "../data/Article";
import { motion } from "motion/react";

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

function Learn() {
    return (
        <>
            <motion.div variants={secondVariants} initial="hidden" animate="show">
                <ArticlesCard
                    header={{
                        heading: "Explore Our Learning Resources",
                        description: "Read informative guides to learn more about phishing and online safety.",
                        ctaText: "See all articles",
                        ctaHref: "#",
                    }}
                    posts={Articles}
                />
            </motion.div>
        </>
    );
}

export default Learn;