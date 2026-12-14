import booking_F from "../assets/quiz/booking_F.jpg"
import clash_F from "../assets/quiz/clash_F.jpg"
import deliveroo_F from "../assets/quiz/deliveroo_F.jpg"
import discord_R from "../assets/quiz/discord_R.jpg"
import Argos_R from "../assets/quiz/Argos_R.jpg"
import gambling_F from "../assets/quiz/gambling_F.jpg"
import greggs_F from "../assets/quiz/greggs_F.jpg"
import personal_F from "../assets/quiz/personal_F.jpg"
import apple_R from "../assets/quiz/apple_R.png"

const questions = [
    {
        id: 1,
        level: "● Beginner",
        colourcode: "text-green-400",
        progressbar: "11%",
        image: booking_F,
        options: ["Real", "Fake"],
        answer: 1,
        explanation: "Details are bare and the phone number on  the bottom is not a business number but a personal phone number. Most companies would have a dedicated landline number starting with 0191. Also doesnt call the user by name just says hi. Vagueness"
        
    },
    {
        id: 2,
        level: "● Beginner",
        colourcode: "text-green-400",
        progressbar: "22%",
        image: clash_F,
        options: ["Real", "Fake"],
        answer: 1,
        explanation: "It is a fake email beacuse of the wrongly spelled email domain. This one can be a hard one especially if you dont know the right spelling for the given domain."
    },
    {
        id: 3,
        level: "● Beginner",
        colourcode: "text-green-400",
        progressbar: "33%",
        image: deliveroo_F,
        options: ["Real", "Fake"],
        answer: 1,
        explanation: "It is fake because of the urgency within the email to try and get the user to share their payment details."
    },
    {
        id: 4,
        level: "● Amateur",
        colourcode: "text-yellow-400",
        progressbar: "44%",
        image: discord_R,
        options: ["Real", "Fake"],
        answer: 0,
        explanation: "The email is real because the email domain is spelled correctly."
    },
    {
        id: 5,
        level: "● Amateur",
        colourcode: "text-yellow-400",
        progressbar: "55%",
        image: Argos_R,
        options: ["Real", "Fake"],
        answer: 0,
        explanation: "Argos is real as its got verified email domain, does not ask for the user to do anything and is literally a receipt."
    },
    {
        id: 6,
        level: "● Amateur",
        colourcode: "text-yellow-400",
        progressbar: "66%",
        image: gambling_F,
        options: ["Real", "Fake"],
        answer: 1,
        explanation: "It is fake because of the urgency within the email to try and get the user to claim the given offer, which would probably involve the user to share their personal details."
    },
    {
        id: 7,
        level: "● Expert",
        colourcode: "text-red-400",
        progressbar: "77%",
        image: greggs_F,
        options: ["Real", "Fake"],
        answer: 1,
        explanation: "The email domain is fake, and the button is fake as you do not need to sign in to redeem a bake. The user would know its automatically added to their app."
    },
    {
        id: 8,
        level: "● Expert",
        colourcode: "text-red-400",
        progressbar: "88%",
        image: personal_F,
        options: ["Real", "Fake"],
        answer: 1,
        explanation: "This is fake as it's got signs of urgency, asks for important documents that your employer would not ask you out of the blue."
    },
    {
        id: 9,
        level: "● Expert",
        colourcode: "text-red-400",
        progressbar: "100%",
        image: apple_R,
        options: ["Real", "Fake"],
        answer: 0,
        explanation: "This is fake as it's got signs of urgency, asks for important documents that your employer would not ask you out of the blue."
    }
]

export default questions