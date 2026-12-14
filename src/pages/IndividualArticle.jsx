import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import SpotlightCard from "../components/ui/SpotlightCard.jsx";
import Articles from "../data/Article.js";
import { Pattern } from "../components/ExploreArticlesCarousel.jsx";

function IndividualArticle() {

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

    const secondVariants = {
        hidden: { opacity: 0, y: 16, scale: 0.93 },
        show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: 'spring', damping: 22, stiffness: 120, delay: 0.85 },
    },
};

    const { slug } = useParams();

    const article = Articles.find((item) => item.slug === slug);

    if (!article) {
        return (
            <div>
                Article not found.
            </div>
        )
    }

    return (
        <>
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-10">
                    <motion.h1 variants={headlineContainerVariants} initial="hidden" animate="show">
                        <motion.span variants={headlineLineVariants} className="block will-change-transform">
                            <p className="mx-20 text-md font-extralight">October 16, 2026</p>
                            <h1 className="mx-20 text-4xl font-extrabold">{article.title}</h1>
                            <p className="mx-20 text-md font-extralight">Written by Malik, Cyber Consultant at PhishWise</p>
                        </motion.span>
                    </motion.h1>
                </div>

                    <motion.div variants={logoVariants} initial="hidden" animate="show" className="flex justify-center md:w-1/2">
                        <img src={article.image} alt={article.title} className="w-200 rounded-4xl" />
                    </motion.div>
            </div>

            <motion.div variants={secondVariants} initial="hidden" animate="show">
            <div>
                <SpotlightCard className="flex justify-center gap-6 rounded-4xl p-10 w-screen shadow-xl" theme="dark" spotlightColor="#ffffff" intensity={0.15} spotlightSize={240} softness={0.7} shape="circle" borderGlow={0.6} proximity={80} smoothing={0.3} grain={0} ambient={false} flare>
                    <div className="flex flex-col gap-6">
                        <div className="bg-gradient-to-r from-[#3869A9] to-[#155EEF] rounded-xl p-6 shadow-xl">
                            <h2 className="text-lg font-bold">In this article:</h2>
                            <ul>
                                {article.sections.map((section) => (
                                    <li key={section.sectionID}>
                                        <a className="underline" href={`#${section.sectionID}`}>
                                            ● {section.heading}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-gradient-to-r from-[#3869A9] to-[#155EEF] rounded-xl p-6 shadow-xl">
                            <h2 className="text-lg font-bold">Relevant links:</h2>
                            {article.url.length > 0 ? (
                                article.url.map((url, index) => (
                                    <p key={index}>
                                        <a
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="underline text-white hover:text-blue-200"
                                        >
                                            {url}
                                        </a>
                                    </p>
                                ))
                            ) : (
                                <p>No relevant links available for this article.</p>
                            )}
                        </div>

                        <div className="bg-gradient-to-r from-[#3869A9] to-[#155EEF] rounded-xl p-6 shadow-xl">
                            <h2 className="text-lg font-bold">Top Articles:</h2>
                            <div>
                                <Pattern />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-10">
                        {article.sections.map((section) => (
                            <section key={section.sectionID} id={section.sectionID}>
                                <h2 className="mb-4 text-2xl font-bold">
                                    {section.heading}
                                </h2>

                                <div className="flex flex-col gap-4">
                                    {section.content.map((paragraph, index) => (
                                    <div key={index}>
                                        {typeof paragraph === "string" ? (
                                            <p className="text-white/80 leading-relaxed">
                                                {paragraph}
                                            </p>
                                        ) : (
                                            <div>
                                                <h3 className="font-bold text-white">
                                                    {paragraph.title}
                                                </h3>
                                                <p className="text-white/80 leading-relaxed">
                                                    {paragraph.description}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                ))}
                                </div>
                            </section>
                        ))}
                    </div>
                </SpotlightCard>
            </div>
            </motion.div>
        </>
    )
}

export default IndividualArticle