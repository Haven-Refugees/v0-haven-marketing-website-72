/**
 * Content for the For Newcomers page. Every visible string is wrapped in `msg()` so the
 * message extractor can find it; components translate it with `t()` at render time.
 * Translations live in messages/en.json and messages/uk.json, keyed by the English text.
 */
const msg = (text: string) => text

export const IMG = "/images/for-newcomers"

export const SIGNUP_URL = "https://app.findhaven.org/signup?usertype=newcomer"
export const CLASSES_URL = "https://app.findhaven.org/signup?usertype=newcomer&program=hlp"
export const LOGIN_URL = "https://app.findhaven.org/login"
export const HELP_CENTRE_URL = "https://findhaven.gorgias.help/en-US"

/** The languages this page is published in. */
export const PAGE_LOCALES = ["en", "uk"] as const
export type PageLocale = (typeof PAGE_LOCALES)[number]

export type StoryIcon = "briefcase" | "stethoscope" | "car" | "phone" | "message" | "laugh" | "star"

export const STORIES: {
  photo: string
  alt: string
  name: string
  city?: string
  outcome: string
  icon: StoryIcon
  quote: string
}[] = [
  {
    photo: "student-ibrahim.webp",
    alt: msg("Ibrahim"),
    name: msg("Ibrahim E."),
    city: msg("Calgary, Alberta"),
    outcome: msg("Better English helped Ibrahim get a job"),
    icon: "briefcase",
    quote: msg(
      "“I appreciate Haven’s role in shaping my life here in Canada; it gave me the foundation I needed to pursue this opportunity.”",
    ),
  },
  {
    photo: "student-natalia.webp",
    alt: msg("Natalia"),
    name: msg("Natalia S."),
    city: msg("Calgary, Alberta"),
    outcome: msg("Better English helped Natalia get a job"),
    icon: "briefcase",
    quote: msg(
      "“It gave me confidence. And I was able to find a job. I arrived in Canada four months ago, and so the Haven English program helped me a lot.”",
    ),
  },
  {
    photo: "olesia-newcomer.webp",
    alt: msg("Olesia"),
    name: msg("Olesia L."),
    city: msg("Edmonton, Alberta"),
    outcome: msg("Better English helped Olesia talk to doctors"),
    icon: "stethoscope",
    quote: msg(
      "“This program gave me confidence to communicate with doctors, in stores, at work, and in my child’s daycare… It helps people start a new life with less stress and more chances for success.”",
    ),
  },
  {
    photo: "student-anna-k.webp",
    alt: msg("Anna"),
    name: msg("Anna K."),
    city: msg("Midland, Ontario"),
    outcome: msg("Better English helped Anna call a taxi"),
    icon: "car",
    quote: msg(
      "“The language barrier used to be my biggest problem, but now I feel much more confident… I can already call a taxi on my own, make a doctor’s appointment, ask people for directions to a particular place, and much more.”",
    ),
  },
  {
    photo: "student-mykhailo.webp",
    alt: msg("Mykhailo"),
    name: msg("Mykhailo B."),
    city: msg("Hamilton, Ontario"),
    outcome: msg("Better English helped Mykhailo answer the phone"),
    icon: "phone",
    quote: msg(
      "“Now I feel more confident when someone asks me questions at work or when I have to answer the phone. It seems like a small thing, but for me, it was a huge problem before.”",
    ),
  },
  {
    photo: "student-vlada.webp",
    alt: msg("Vlada"),
    name: msg("Vlada T."),
    city: msg("Edmonton, Alberta"),
    outcome: msg("Better English helped Vlada speak without fear"),
    icon: "message",
    quote: msg(
      "“I felt insecure and ashamed of my basic vocabulary and mistakes… The course helped me overcome my fear of making mistakes when speaking.”",
    ),
  },
  {
    photo: "student-kateryna.webp",
    alt: msg("Kateryna"),
    name: msg("Kateryna G."),
    city: msg("Toronto, Ontario"),
    outcome: msg("Better English helped Kateryna make jokes"),
    icon: "laugh",
    quote: msg(
      "“I’ve been feeling a lot better lately because I can finally make jokes, which makes my conversation more lively.”",
    ),
  },
  {
    photo: "student-anna.webp",
    alt: msg("Anna"),
    name: msg("Anna"),
    outcome: msg("Anna found the best teacher she’s ever had"),
    icon: "star",
    quote: msg("“5 months of learning English with a Canadian native speaker – truly the best teacher I’ve ever had.”"),
  },
]

export const TEACHERS = [
  { photo: "teacher-larysa-sokolovska.jpg", name: msg("Larysa S."), city: msg("Ottawa, ON") },
  { photo: "teacher-areej-alasadi.jpg", name: msg("Areej A."), city: msg("Montreal, QC") },
  { photo: "teacher-horia-sardarzada.jpg", name: msg("Horia S."), city: msg("Toronto, ON") },
  { photo: "teacher-lidia-castro.jpg", name: msg("Lidia C."), city: msg("Montreal, QC") },
  { photo: "teacher-olga-kasyan.jpg", name: msg("Olga K."), city: msg("Winnipeg, MB") },
  { photo: "teacher-anna-kovalenko.jpg", name: msg("Anna K."), city: msg("Calgary, AB") },
  { photo: "teacher-josh-avolio.jpg", name: msg("Josh A."), city: msg("Welland, ON") },
]

export const VOLUNTEERS = [
  { photo: "volunteer-erika.jpg", name: msg("Erika"), city: msg("Lives in Calgary"), alt: msg("Erika smiling in front of a flowering bush") },
  { photo: "volunteer-ken-small.jpg", name: msg("Ken"), city: msg("Lives in Mississauga"), alt: msg("Ken laughing and holding his small dog in a knitted hat") },
  { photo: "volunteer-stephanie.jpg", name: msg("Stephanie"), city: msg("Lives in Montreal"), alt: msg("Stephanie in glasses, taking a selfie on a sunny street") },
  { photo: "volunteer-joao.jpg", name: msg("João"), city: msg("Lives in Toronto"), alt: msg("João laughing, wearing glasses") },
  { photo: "volunteer-barb-kitchen.jpg", name: msg("Barb"), city: msg("Lives in Toronto"), alt: msg("Barb smiling at her kitchen table") },
  { photo: "volunteer-henry.jpg", name: msg("Henry"), city: msg("Lives in New Westminster"), alt: msg("Henry smiling on a beach at sunset") },
  { photo: "volunteer-reshmi.jpg", name: msg("Reshmi"), city: msg("Lives in Toronto"), alt: msg("Reshmi smiling") },
  { photo: "volunteer-skylar.jpg", name: msg("Skylar G."), city: msg("Lives in Edmonton"), alt: msg("Skylar in a light grey suit outdoors") },
  { photo: "volunteer-ina.jpg", name: msg("Ina"), city: msg("Lives in Halifax"), alt: msg("Ina smiling, resting her chin on her hand by a harbour") },
  { photo: "volunteer-ryan.jpg", name: msg("Ryan B."), city: msg("Haven volunteer"), alt: msg("Ryan smiling, resting his chin on his hands") },
  { photo: "volunteer-jessica.jpg", name: msg("Jessica"), city: msg("Lives in Montreal"), alt: msg("Jessica smiling in front of autumn trees") },
  { photo: "volunteer-donna.jpg", name: msg("Donna P."), city: msg("Lives in Cambridge"), alt: msg("Donna standing in a field in a denim jacket") },
]

export type Speaker = "you" | "volunteer"

/** Bubble text keeps its designed line break as "\n". */
export const TOPICS: { title: string; bubbles: [Speaker, string][] }[] = [
  {
    title: msg("Getting to know your city"),
    bubbles: [
      ["you", msg("“I’m new in Montreal.\nWhere should I eat?”")],
      ["volunteer", msg("“Try a restaurant in Little Italy!\nWhat food do you like?”")],
    ],
  },
  {
    title: msg("Job interview practice"),
    bubbles: [
      ["you", msg("“I’m always so nervous\nin interviews.”")],
      ["volunteer", msg("“Let’s work on that! Tell me about\nwhat you used to do for work.”")],
    ],
  },
  {
    title: msg("Life back home"),
    bubbles: [
      ["volunteer", msg("“Where did you live\nin Ukraine?”")],
      ["you", msg("“My family lived in Odessa.\nI’d love to share more about it.”")],
    ],
  },
  {
    title: msg("Favourite shows"),
    bubbles: [
      ["you", msg("“Can you recommend\na good Canadian show?”")],
      ["volunteer", msg("“Try Kim’s Convenience, it’s funny!\nWhat do you like to watch?”")],
    ],
  },
  {
    title: msg("Ordering a coffee"),
    bubbles: [
      ["you", msg("“Can I get\na small coffee, please?”")],
      ["volunteer", msg("“Sure!\nFor here or to go?”")],
    ],
  },
  {
    title: msg("Booking an appointment"),
    bubbles: [
      ["you", msg("“Can I book an appointment\nfor Tuesday?”")],
      ["volunteer", msg("“Sure!\nMorning or afternoon?”")],
    ],
  },
  {
    title: msg("At the dentist"),
    bubbles: [
      ["you", msg("“My tooth hurts when\nI drink something cold.”")],
      ["volunteer", msg("“Good! You can also say\n‘My tooth is sensitive.’”")],
    ],
  },
  {
    title: msg("At the pharmacy"),
    bubbles: [
      ["you", msg("“Should I take this\nwith food?”")],
      ["volunteer", msg("“Great question. Let’s practise\nwhat the pharmacist might say.”")],
    ],
  },
  {
    title: msg("Your first job interview"),
    bubbles: [
      ["you", msg("“I was a nurse\nfor eight years.”")],
      ["volunteer", msg("“Amazing! Tell me about\na busy day at work.”")],
    ],
  },
  {
    title: msg("Your child’s school"),
    bubbles: [
      ["you", msg("“How is my daughter\ndoing in class?”")],
      ["volunteer", msg("“Perfect. Teachers love it\nwhen parents ask that.”")],
    ],
  },
  {
    title: msg("Opening a bank account"),
    bubbles: [
      ["you", msg("“I’d like to open\na new account, please.”")],
      ["volunteer", msg("“Nice! Next they’ll ask for your ID.\nLet’s try it.”")],
    ],
  },
  {
    title: msg("Meeting your neighbours"),
    bubbles: [
      ["you", msg("“So cold today!\nIs it always like this?”")],
      ["volunteer", msg("“Ha! Wait until February.\nYou’ll get used to it.”")],
    ],
  },
]

/** Eligibility rules may change; edit them here. */
export const ELIGIBILITY_RULES = [
  msg("You live in Canada"),
  msg("You left your country because of war or conflict"),
  msg("You are 18 or older"),
]

export const ELIGIBILITY_INCLUDES = [
  msg("Refugees and refugee claimants"),
  msg("People who came through a Canadian humanitarian program, such as CUAET holders and evacuees from Gaza"),
  msg("Newcomers from countries affected by conflict"),
]

export const FAQS = [
  {
    q: msg("How can Haven help me?"),
    a: msg(
      "You can practise English or French with Canadian volunteers, for free, by video. If you want to learn faster, you can also join the Haven Language Program, with classes from professional teachers.",
    ),
  },
  {
    q: msg("Is Haven free?"),
    a: msg(
      "Yes. Conversations with volunteers are free. Only Language Program classes have a small fee, from $2.50 to $7.50 a class depending on your situation, to make sure students commit.",
    ),
  },
  {
    q: msg("Who will I talk to?"),
    a: msg(
      "You choose. You can look at profiles of Canadian volunteers by city, language or country of origin, and say hello to anyone you like. Every member verifies their ID before joining.",
    ),
  },
  {
    q: msg("What if my English or French is very low?"),
    a: msg(
      "That’s okay. Many volunteers are happy to help at any language level. Language Program classes start at beginner level (CLB 1).",
    ),
  },
  {
    q: msg("I’ve never heard of Haven. Who are you?"),
    a: msg(
      "Haven is a registered Canadian charity (CRA #758177547 RR 0001). We connect newcomers with Canadian volunteers and teachers. More than 20,000 newcomers and volunteers have joined, and CBC has featured our work.",
    ),
  },
]
