const Articles = [
    {
        id: 1,
        slug: "how-to-identify-phishing-emails",
        title: "How to Identify Phishing Emails",
        category: "Email Security",
        description: "Learn how to recognise suspicious emails and protect yourself from phishing attacks.",
        sections: [
            {
                sectionID: "what-is-phishing",
                heading: "What is Phishing",
                content: [
                    "Phishing is the activity of criminals posing as someone you trust, such as your bank, a delivery service and your university. The main goal is to infect your device with malware, your password or your money.",
                    "Between coursework updates, your inbox is full of emails about finance, course changes and accommodations notices. Knowing this, scammers hide fake emails among the real ones. Busy schedules and habitual email use can be susceptible to phishing. According to research conducted by Vishwanth et al., (2011), we tend to skim emails and respond automatically, the more emails you receive the more likely to make mistakes."
                ]
            },
            {
                sectionID: "red-flags-to-check-before-responding",
                heading: "Red flags to check before responding:",
                content: [ 
                    {
                        title: "Attachments you were not expecting:",
                        description: "Any documents that ask you to enable content and zip files."
                    },
                    {
                        title: "Request for your password or login code:",
                        description: "University IT team will never ask for these by email"
                    },
                    {
                        title: "Suspicious sender address:",
                        description: "The name says IT service, but the actual sender address is an unfamiliar domain."
                    },
                    {
                        title: "Link that does not add up:",
                        description: "Link that mentions or says one thing then redirects to somewhere else."
                    },
                    {
                        title: "Pressure to act:",
                        description: "Words like “your account will be suspended today”, are signs to stop you thinking."
                    }
                ]
            },
            {
                sectionID: "scenario",
                heading: "Scenario",
                content: [
                    "You get an email from library service mentioning you owe £50 in fines and your account will be suspended if you do not open the attached invoice.",
                    "The email is from notices@library-support.example, the emails are not your University domain. The email is from an unfamiliar sender, threats and surprise attachment, that is three red flags.",
                    "Do not open it, log in your university library account using your login details or contact the library with details from the university website.",
                    "Research conducted by Buravicius, Taib and Han (2022), tested how common warning signs and time pressure affects whether people spot phishing or not. Many participants struggled to distinguish phishing emails from genuine emails."
                ]
            },
            {
                sectionID: "stay-safe-and-report-it",
                heading: "Stay Safe and Report It:",
                content: [
                    "Pause before clicking open or reply.",
                    "Turn on multi-factor authentication wherever possible.",
                    "Report any suspicious email to your university IT service desk or forward them to report@phishing.gov.uk (NCSC).",
                    "If you already clicked or opened something, tell the IT support and if typed in a password change your password from a device you trust."
                ]
            },
            {
                sectionID: "test-your-knowledge",
                heading: "Test Your Knowledge",
                content: [
                    {
                        question: "You receive an email from Student Finance, using your full name and asking you to confirm your bank details on an attached form within 24 hours. What is the biggest red flag?",
                        options: [
                            "A) It mentions Student Finance",
                            "B) It uses your full name",
                            "C) It asks for your bank details through an attachment with a deadline."
                        ],
                        answer: "C",
                        explanation: "Scammers can identify your name easily, which proves nothing. A tight deadline and a surprise request for bank details is the real red flag."
                    }
                ]
            }
        ]
    },
    {
        id: 2,
        slug: "how-to-spot-suspicious-links",
        title: "How to Spot Suspicious Links",
        category: "Website and URL Security",
        description: "Learn how to spot malicious patterns before clicking any URL links from the internet.",
        sections: [
            {
                sectionID: "why-do-links-matter",
                heading: "Why do links matter?",
                content: [
                    "The majority of phishing attempts end with a fake login page. It can perfectly replicate the colours, layout and logo of your university, so the appearance alone will not tell you it is fake.",
                    "Dhamija and hearts (2006), found that many consumers were tricked by convincing fake websites to fool many people, because they ignored browser’s security alert and judged the site based only on how it looks.",
                    "Quick skill: reading a web address, beats most of the scams."
                ]
            },
            {
                sectionID: "how-to-read-a-web-address",
                heading: "How to read a web address",
                content: [
                    "Example: https://portal.uni.example/student:",
                    "- https:// : Clearly means the connection is encrypted",
                    "- portal. : is a subdomain.",
                    "- uni.example : Is the domain, which tells who owns the website.",
                    "- /student: The page on that site.",
                    "Note: For the UK universities look at the name before.ac.uk."
                ]
            },
            {
                sectionID: "red-flags",
                heading: "Red Flags",
                content: [
                    "Your university name is in the wrong place: At the start of a different domain or after the /.",
                    "Look like domains: One letter swapped (unl for uni) or extra letters/ words added (uni-login).",
                    "Shortened links: This completely hides the destination."
                ]
            },
            {
                sectionID: "scenario",
                heading: "Scenario",
                content: [
                    "You receive an email which says your campus WiFi access run out today, with link that reads login.uni.example. You press and pause it, the preview shows https: //uni.example.wifi-renwtest/login. You found that is not your university WiFi, check the university Wi-Fi status directly through the university website."
                ]    
            },

        ]
    },
    {
        id: 3,
        slug: "how-cybercriminal-use-urgency-and-impersonation",
        title: "How Cybercriminals Use Urgency and Impersonation",
        category: "Social Engineering",
        description: "Learn how cybercriminals use social engineering exploitation to manipulate their victims.",
        sections: [
            {
                sectionID: "how",
                heading: "How?",
                content: [
                    "Not every cyber-attack requires sophisticated technology. Most of the attackers just need you to trust the wrong person.  Tricking people into giving over information or doing something risky, this is called social engineering. Scammers sometimes pretend to be someone you trust, such as your university IT department, your bank or professor.",
                    "They may contact you via different platform, for instance email, text, phone, Teams or by WhatsApp. Additionally, phishing messages typically include multiple convincing methods simultaneously (Ferreira, Coventry and Lenzini 2015)."
                ]
            },
            {
                sectionID: "scenario",
                heading: "Scenario",
                content: [
                    "You received a message from “module leader”, that they are tied up in a meeting and need a quick help to purchase £50 worth gift cards as prizes for students and forward the codes? and they will pay you the amount back.",
                    "The authority, helpfulness and no easy way to check if it is real. It is a typical scam message. The university staff will never ask for purchasing gift cards. Contact the department or speak to them directly."
                ]
            },
            {
                sectionID: "evidence-from-research",
                heading: "Evidence from Research:",
                content: [
                    "According to Auton and Sturman (2025), The people who had more time to evaluate phishing emails were better at identifying phishing emails. However, having less time did not influence the effectiveness of individual techniques. Moreover, according to Ferreira and Teles (2019), the most common types of manipulative techniques that are used in phishing emails include emotions, authority and trust appeals."
                ]
            },
            {
                sectionID: "stay-safe-and-report",
                heading: "Stay Safe and Report",
                content: [
                    "- Always check who you are dealing with.",
                    "Treat urgency request as a reason to slow down.",
                    "Never share any personal details like login bank details just because you received a request to do.",
                    "Be careful of any messages involving secret payment or gift cards.",
                    "Report any impersonation to your university IT desk.",
                    "Note: Always check yourself for anything that sounds important and urgent."
                ]
            }

        ]
    }
]

export default Articles