// Approved FAQ text for the homepage help assistant.
// Questions and answers are copied word for word from the approved list.
// Do not rewrite, add or remove any entry without approval from the Haven team.

export type HelpTopicId = "volunteering" | "learning" | "about"

export type ExtraNotice = "finalDecision" | "notAdvice" | "safetyRisk"

export type Faq = {
  id: string
  topic: HelpTopicId
  question: string
  answer: string
  notices: ExtraNotice[]
}

export const HELP_TOPICS: { id: HelpTopicId; label: string }[] = [
  { id: "volunteering", label: "Volunteering" },
  { id: "learning", label: "Learning English or French" },
  { id: "about", label: "About Haven" },
]

export const FAQS: Faq[] = [
  // Volunteering
  {
    id: "volunteer-who",
    topic: "volunteering",
    question: "Who can volunteer with Haven?",
    answer:
      "Anyone aged 18 or older living in Canada can sign up as a Haven supporter. You don't need volunteer experience, teaching qualifications or a background in refugee support.",
    notices: ["finalDecision"],
  },
  {
    id: "volunteer-signup",
    topic: "volunteering",
    question: "How do I sign up to volunteer, and is there training?",
    answer:
      "No formal training is required. Create a supporter account at https://app.findhaven.org/signup?usertype=local, then complete your profile with your interests, availability and language. You can then browse newcomer profiles and send a match request. Once your match accepts, you can message each other and arrange a conversation.",
    notices: [],
  },
  {
    id: "volunteer-skills",
    topic: "volunteering",
    question: "Do I need to be a teacher or speak another language to volunteer?",
    answer:
      "No. If you're comfortable having a conversation in English or French, you're well equipped to help. Being friendly, patient and willing to listen matters most.",
    notices: [],
  },
  {
    id: "volunteer-time",
    topic: "volunteering",
    question: "How much time do volunteers need to commit?",
    answer:
      "That's up to you. We recommend starting with one 30-minute conversation. Some supporters meet a match once, while others meet weekly for months or years. There is no fixed end date. Please be clear about your availability and keep the meetings you agree to.",
    notices: [],
  },
  {
    id: "volunteer-topics",
    topic: "volunteering",
    question: "What do volunteers talk about, and do I need lesson plans?",
    answer:
      "You don't need lesson plans. You might talk about everyday life, food, hobbies, Canadian culture, or conversations people have at a store, appointment or workplace. Haven provides conversation prompts and guidance to help you start.",
    notices: [],
  },
  {
    id: "volunteer-choice",
    topic: "volunteering",
    question: "Can volunteers choose who they talk to?",
    answer:
      "Yes. You choose which profiles to contact and which requests to accept, and both people must agree before a match is made. You can also make your profile invisible, so you can contact people without receiving new requests. You can filter profiles by nationality.",
    notices: [],
  },
  {
    id: "volunteer-multiple",
    topic: "volunteering",
    question: "Can I support more than one person?",
    answer:
      "Yes, if your schedule allows. There's no expectation to take on more matches than you're comfortable with.",
    notices: [],
  },
  {
    id: "volunteer-hours",
    topic: "volunteering",
    question: "Can Haven confirm my volunteer hours or give me a reference?",
    answer:
      "Haven may be able to confirm your participation and activities recorded on the platform, such as completed meetings. It can only verify what its records support. If you need a specific letter or number of hours, email info@findhaven.org to ask what is possible before you rely on it.",
    notices: [],
  },
  {
    id: "teacher-jobs",
    topic: "volunteering",
    question: "How do I apply to be a paid teacher?",
    answer:
      "Send your resume to info@findhaven.org. Paid teaching and conversation volunteering are separate roles. Creating a supporter account is not a teaching application.",
    notices: ["notAdvice"],
  },

  // Learning English or French
  {
    id: "learner-eligibility",
    topic: "learning",
    question: "Who can use Haven's services for newcomers, and can refugee claimants join?",
    answer:
      "Haven supports adults living in Canada who are fleeing conflict. This includes refugees, refugee claimants, people who came through Canadian humanitarian programs such as CUAET, and newcomers from other conflict-affected countries. If your status has since changed, you may still qualify if you arrived for humanitarian reasons less than ten years ago. Proof is required. If you're unsure, sign up and the Haven team will help work out whether you're eligible.",
    notices: ["finalDecision", "notAdvice"],
  },
  {
    id: "learner-outside-canada",
    topic: "learning",
    question: "Can I register before I arrive in Canada?",
    answer:
      "No. You must live in Canada to register, apply or use Haven's services for newcomers.",
    notices: ["finalDecision", "notAdvice"],
  },
  {
    id: "learner-age",
    topic: "learning",
    question: "Can children or older adults use Haven?",
    answer:
      "Haven accounts are for adults aged 18 or older, including older adults. Children cannot join classes. They can take part in volunteer conversations only through a parent's account, with the parent present the whole time.",
    notices: ["finalDecision"],
  },
  {
    id: "learner-signup",
    topic: "learning",
    question: "How do I join as a newcomer or apply for English classes?",
    answer:
      "Create a newcomer account at https://app.findhaven.org/signup?usertype=newcomer. It takes less than 10 minutes. For English classes, follow the Language Program application steps on your dashboard after you sign up. Creating a profile does not confirm a class place.",
    notices: [],
  },
  {
    id: "conversation-only",
    topic: "learning",
    question: "Can I practise with a volunteer without taking classes?",
    answer:
      "Yes. Conversation practice with volunteers is free and separate from the classes. You still need to meet Haven's eligibility and account requirements.",
    notices: ["finalDecision"],
  },
  {
    id: "volunteer-help-scope",
    topic: "learning",
    question: "Can Haven or volunteers help with jobs, housing, or immigration?",
    answer:
      "Volunteers mainly help with conversation practice. Some may also discuss resumes, job searching, networking and getting to know the community. Haven does not provide legal services and does not guarantee a job, housing or an immigration outcome.",
    notices: ["notAdvice"],
  },
  {
    id: "beginner-english",
    topic: "learning",
    question: "Can I join classes if I speak little or no English?",
    answer:
      "Yes. You can join even if you're just beginning. For classes, you need enough reading and digital skills to use a computer and read course materials. You can also practise with volunteers at any level.",
    notices: ["finalDecision"],
  },
  {
    id: "french",
    topic: "learning",
    question: "Can I learn or practise French?",
    answer:
      "You can practise French with Haven volunteers. Haven does not currently offer teacher-led French classes. They are planned, but no start date has been announced.",
    notices: [],
  },
  {
    id: "class-format",
    topic: "learning",
    question: "How do the English classes work, and how long is the program?",
    answer:
      "The program is online and lasts 20 weeks, split into the first 10 weeks and the second 10 weeks. Each week has one 60-minute group lesson and one 60-minute individual lesson. Classes have up to four students and range from CLB 1 to 8. You can't take only individual lessons or use only the materials.",
    notices: [],
  },
  {
    id: "class-time",
    topic: "learning",
    question: "How much time do classes take each week?",
    answer:
      "Plan for about 6 hours a week: 2 hours of lessons, about 2 hours of conversation practice and at least 2 hours of homework. You are expected to meet with a Haven volunteer at least once a week.",
    notices: [],
  },
  {
    id: "class-schedule",
    topic: "learning",
    question: "When are classes held?",
    answer:
      "Classes run on evenings and weekends. Your class time depends on your availability, your level and teacher availability.",
    notices: [],
  },
  {
    id: "class-attendance",
    topic: "learning",
    question: "What if I miss classes?",
    answer:
      "In each 10-week half of the program, you may miss at most two of the 20 lessons. If you miss a third, you may be removed from the program, but this is not automatic.",
    notices: ["finalDecision"],
  },
  {
    id: "class-fees",
    topic: "learning",
    question: "How much do English classes cost?",
    answer:
      "Teacher-led English classes currently cost CAD $2.50 to $7.50 per class, depending on your situation. Your rate is confirmed during your interview, before you pay, and the lowest rate does not apply to everyone. Conversation practice with volunteers is free.",
    notices: ["finalDecision"],
  },
  {
    id: "class-deposit",
    topic: "learning",
    question: "What is the deposit, and when do I pay?",
    answer:
      "New students pay a deposit, which counts toward their first 10 weeks. The rest is due before classes start. The Haven team will confirm the amounts and dates. Paying does not confirm a seat or schedule.",
    notices: ["finalDecision"],
  },
  {
    id: "class-refunds",
    topic: "learning",
    question: "Can I get a refund for classes?",
    answer:
      "Class payments are generally non-refundable. A refund may be available if Haven cancels or cannot provide your classes. There is generally no refund if you withdraw, miss classes or are removed from the program. Stopping does not add extra fees. Read the full policy at https://findhaven.org/en/refund-policy.",
    notices: ["finalDecision"],
  },
  {
    id: "interview-assessment",
    topic: "learning",
    question: "Is there an interview or English test before classes?",
    answer:
      "Yes. There is a free introductory interview and a separate English assessment. They help Haven understand your needs and place you at a suitable level. If you miss one appointment you can reschedule, but if you miss two you cannot continue.",
    notices: ["finalDecision"],
  },
  {
    id: "class-wait",
    topic: "learning",
    question: "How long does it take to get a class?",
    answer:
      "Placement takes one to six weeks on average. Offering more available times can help. A specific start date is not guaranteed.",
    notices: [],
  },
  {
    id: "class-requests",
    topic: "learning",
    question: "Can I choose my teacher or join a friend's class?",
    answer:
      "You can ask, but it isn't guaranteed. Placement depends on your level, student and teacher availability, and which classes are needed.",
    notices: [],
  },
  {
    id: "class-progress",
    topic: "learning",
    question: "How fast will my English improve, and what is the highest level?",
    answer:
      "The goal is to improve by at least one CLB level in speaking or listening over the 20 weeks. This varies from person to person and is not guaranteed. An assessment shows whether you are ready to move up. The highest level Haven offers is CLB 8 in speaking and listening.",
    notices: [],
  },
  {
    id: "certificate",
    topic: "learning",
    question: "Do I get a certificate, and can I use it for immigration?",
    answer:
      "You can request a certificate after you complete the progression assessment. It cannot be used for immigration applications and is not intended for citizenship or university applications. It is not equivalent to a CELPIP or LINC assessment.",
    notices: ["notAdvice"],
  },
  {
    id: "celpip",
    topic: "learning",
    question: "Does Haven prepare students for CELPIP?",
    answer:
      "Haven does not offer dedicated CELPIP preparation. Its general English classes cover topics that are relevant to CELPIP.",
    notices: ["notAdvice"],
  },
  {
    id: "sample-lesson",
    topic: "learning",
    question: "Can I see a sample lesson?",
    answer: "Sample lessons aren't currently available to view.",
    notices: [],
  },
  {
    id: "referrals",
    topic: "learning",
    question: "Can I refer a friend, and is there a reward?",
    answer: "Yes, you can refer a student to help them. There is currently no referral reward.",
    notices: [],
  },

  // About Haven
  {
    id: "what-is-haven",
    topic: "about",
    question: "What is Haven?",
    answer:
      "Haven is a registered Canadian charity (CRA number 758177547 RR 0001). It connects refugees and newcomers fleeing conflict with volunteers in Canada for free English and French conversation practice. Haven also offers a 20-week online English program led by teachers, which has a fee.",
    notices: [],
  },
  {
    id: "is-it-free",
    topic: "about",
    question: "Is Haven free?",
    answer:
      "Volunteering is free, and so is conversation practice with volunteers. Teacher-led English classes have a fee.",
    notices: ["finalDecision"],
  },
  {
    id: "call-recording",
    topic: "about",
    question: "Are video calls recorded or monitored?",
    answer:
      "Yes. For safety, every one-to-one video call arranged through Haven is recorded and automatically transcribed. Software checks for signs of harm, and staff review content only when a possible problem is flagged or reported. You are told about this before your first call. Recordings are deleted after 7 days. Transcripts and call-chat text are kept for 12 months, and material used in a decision about a person for 18 months. Read more at https://findhaven.org/en/privacy-policy.",
    notices: ["safetyRisk"],
  },
  {
    id: "safety-rules",
    topic: "about",
    question: "How does Haven keep people safe?",
    answer:
      "Haven's community rules prohibit requests for money, harassment, sexual advances and pressure to move conversations off the platform. You can stop a conversation at any time and report a concern to Haven. You should never feel pressured to send money or share sensitive information.",
    notices: ["safetyRisk"],
  },
  {
    id: "volunteer-verification",
    topic: "about",
    question: "Are volunteers screened, ID-verified or background checked?",
    answer:
      "Volunteers can choose to verify their identity with government ID, but it is not required, so not every volunteer is verified. This confirms identity and is not a criminal background check. ID is submitted to Stripe, and Haven does not receive or store the document or photo. You choose who you connect with, and you can stop a conversation and report a concern at any time.",
    notices: ["safetyRisk"],
  },
  {
    id: "video-calls",
    topic: "about",
    question: "How do the online conversations work?",
    answer:
      "Once two people match, they message each other through Haven to agree on a time. Conversations take place by video on Google Meet, arranged and joined through Haven. You need a microphone and camera.",
    notices: [],
  },
  {
    id: "in-person",
    topic: "about",
    question: "Do I have to meet in person?",
    answer:
      "No. Most connections are online. In-person meetings are optional and should be in a public place. For students in the English program, in-person meetings do not replace the required online practice on Haven.",
    notices: ["safetyRisk"],
  },
  {
    id: "devices",
    topic: "about",
    question: "Do I need to download an app?",
    answer:
      "No. You can use Haven in a web browser on a computer or laptop. You do not have to download the mobile app.",
    notices: [],
  },
  {
    id: "app-languages",
    topic: "about",
    question: "What languages is the Haven app available in?",
    answer:
      "Besides English, the app interface offers Ukrainian, Arabic, Spanish, French and Farsi. Messages can also be translated into your preferred language within the app.",
    notices: [],
  },
  {
    id: "signup-problem",
    topic: "about",
    question: "I am having trouble signing up. What should I do?",
    answer:
      "If you haven't received the verification email, check that you entered the correct email address, then look in your spam or junk folder. If your country is missing from the list, do not choose an inaccurate one just to finish. Email info@findhaven.org with a description of the missing option or error. Never send anyone your password or verification code.",
    notices: [],
  },
  {
    id: "signup-needs",
    topic: "about",
    question: "What do I need to create an account?",
    answer:
      "You need an email address, a phone number and some details about yourself. Signing up takes less than 10 minutes.",
    notices: [],
  },
  {
    id: "privacy-requests",
    topic: "about",
    question: "Who do I contact about privacy or deleting my information?",
    answer:
      "Email privacy@findhaven.org. The team will review your request and confirm what can be deleted or provided.",
    notices: [],
  },
  {
    id: "contact",
    topic: "about",
    question: "How can I contact Haven?",
    answer:
      "Email info@findhaven.org. If you already have an account, log in and use the support chat there.",
    notices: [],
  },
  {
    id: "government",
    topic: "about",
    question: "Is Haven part of the government?",
    answer:
      "No. Haven is a registered charity. It is not funded by or affiliated with the Canadian government.",
    notices: [],
  },
  {
    id: "donate-partner",
    topic: "about",
    question: "How can I donate, or get my company or organization involved?",
    answer:
      "You can donate at https://findhaven.org/donate to help more newcomers access language learning. If your company, community group or organization would like to get involved, email info@findhaven.org.",
    notices: [],
  },
]
