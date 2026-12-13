import ArticlesCard from "../components/ArticlesCard";
import Articles from "../data/Article";

function Learn() {
    return (
        <>
            <ArticlesCard
                header={{
                    heading: "Explore Our Learning Resources",
                    description: "Read informative guides to learn more about phishing and online safety.",
                    ctaText: "See all articles",
                    ctaHref: "#",
                }}
                posts={Articles}
            />
        </>
    );
}

export default Learn;