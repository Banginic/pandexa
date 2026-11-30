import { FAQItem } from "./types";

export const faqData: FAQItem[] = [
  {
    question: "What is Ballota?",
    answer:
      "Ballota is an online voting platform that lets organizations and communities hold transparent, secure elections, and lets voters take part from any device with an internet connection.",
  },
  {
    question: "Who can create an election on Ballota?",
    answer:
      "Any registered organizer, such as an association, school, company or community group, can create an election, define its positions and candidates, and set the voting period.",
  },
  {
    question: "Who is eligible to vote?",
    answer:
      "Only voters approved by the election organizer can vote. Eligibility is set by the organizer and follows the rules of the organization running the election.",
  },
  {
    question: "How do I cast my vote?",
    answer:
      "Sign in to your account, open the election you are eligible for, review the candidates, select your choice and confirm. You will see a confirmation once your vote has been recorded.",
  },
  {
    question: "Can I change my vote after submitting it?",
    answer:
      "No. Once you confirm your vote it is final and cannot be changed or cast a second time, which keeps every election fair.",
  },
  {
    question: "Is my vote secure and private?",
    answer:
      "Yes. Your vote is protected and recorded securely, and each eligible voter can vote only once per election. Your individual choice is not displayed to other voters.",
  },
  {
    question: "Can I vote from my phone?",
    answer:
      "Yes. Ballota works on smartphones, tablets and computers, so you can vote from anywhere during the voting period.",
  },
  {
    question: "When and how are results published?",
    answer:
      "Results are available as soon as the election closes, or live while voting is open if the organizer has enabled live results. Each election page shows its current status.",
  },
  {
    question: "How can I view candidates and their details?",
    answer:
      "Open the Candidates page, or the page of a specific election, to see each candidate's profile and the position they are running for before you vote.",
  },
  {
    question: "What should I do if I have trouble voting or signing in?",
    answer:
      "Check your internet connection and confirm you are using the right account, then try again. If the problem continues, contact us through the Contact page and we will help you as quickly as possible.",
  },
] as const;
