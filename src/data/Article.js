const Articles = [
    {
        id: 1,
        slug: "identify-phishing-emails",
        title: "How to Identify Phishing Emails",
        category: "Email Security",
        description: "Learn how to recognise suspicious emails and protect yourself from phishing attacks.",
        sections: [
            {
                heading: "What is Phishing",
                content: [
                    "Phishing is the activity of criminals posing as someone you trust, such as your ban, a delivery servicxe and your university. The main goal is to infect your device with malware, your password or your money.",
                    "Between coursework updates, your inbox is full of emails about finance, course changes and accommodations notices. Knowing this, scammers hide fake emails among the real ones. Busy schedules and habitual email use can be susceptible to phishing. According to research conducted by Vishwanth et al., (2011), we tend to skim emails and respond automatically, the more emails you receive the more likely to make mistakes."
                ]
            },
            {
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
                heading: "Scenario",
                content: [
                    "You get an email from library service mentioning you owe £50 in fines and your account will be suspended if you do not open the attached invoice.",
                    "The email is from notices@library-support.example, the emails are not your University domain. The email is from the wrong sender, threads and surprise attachment, that is three red flags.",
                    "Do not open it, log in your university library account using your login details or contact the library with details from the university website.",
                    "A research conducted by Buravicius, Taib and Han (2022), tested how common warning signs and time pressure affects whether people spot phishing or not. Many participants struggled to distinguish phishing emails from genuine emails."
                ]
            },
            {
                heading: "Stay Safe and Report It:",
                content: [
                    "Pause before clicking open or reply.",
                    "Turn on multi-factor authentication wherever possible.",
                    "Report any suspesious email to your university IT service desk or forward them to report@phishing.gov.uk (NCSC).",
                    "If you already clicked or opened something, tell the IT support and if typed in a password change your password from a device you trust."
                ]
            },
            {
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
    }
]

export default Articles