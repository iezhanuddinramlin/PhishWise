import CardNav from "./CardNav";
import PhishWiseLogo from "../assets/P.png";

const items = [
  {
    label: "Learn",
    description: "Explore articles and learn how to identify phishing attacks.",
    links: [
      { label: "Latest Articles", href: "/learn" }
    ]
  },
  {
    label: "Practice",
    description: "Test your knowledge and improve your phishing awareness.",
    links: [
      { label: "Take the Quiz", href: "/quiz" }
    ]
  },
  {
    label: "Discover",
    description: "Find out more about PhishWise and how it works.",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "About Us", href: "/about" }
    ]
  }
];

function Navbar() {
  return (
    <CardNav
      logo={PhishWiseLogo}
      logoAlt="PhishWise Logo"
      logoHref="/"
      items={items}
      cta={{
        label: "Get started",
        href: "/learn"
      }}
      theme="dark"
      surface="glass"
      accentColor="#155EEF"
      cardEffect="fade"
      openOn="click"
      stagger={0.12}
      bounce={0.2}
      speed={1}
      cardHeight={176}
      maxWidth={1100}
      menuLabel
      intro
    />
  );
}

export default Navbar;