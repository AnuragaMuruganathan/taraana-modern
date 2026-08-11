/**
 * Single source of truth for every piece of academy copy on the site.
 *
 * All factual content (history, founder biography, faculty biographies, course
 * structure, examination details, addresses and phone numbers) is taken from
 * the academy's existing website. Nothing here is invented — where the academy
 * has not published information yet, an explicit `[Add ...]` placeholder is
 * used so the gap is visible rather than filled with fabricated claims.
 */

export const academy = {
  name: "Taraana Academy of Kathak",
  shortName: "Taraana",
  city: "Chennai",
  foundedYear: 2015,
  tagline:
    "The only studio dedicated solely for the practice of Kathak, Hindustani Vocals, and Yoga in the heart of Chennai city.",
  intro:
    "Taraana Academy Of Kathak is a Chennai based institute that provides training in Kathak. Built on an aim to promote 'Shudh' (pure) Kathak in a social and educational context, Taraana Academy strives to develop a systematic dance training programme.",
  creed: {
    lead: "At Taraana, we strongly believe that a strong dancer is created in the",
    emphasisOne: "studio",
    middle: "and a star performer is born",
    emphasisTwo: "onstage",
  },
} as const;

export const contact = {
  phones: ["+91 95000 81900", "+91 7358438454"],
  email: "contact@taraanaacademy.in",
  instagram: {
    handle: "@taraanaacademy_kathak",
    url: "https://www.instagram.com/taraanaacademy_kathak/",
  },
  facebook: {
    handle: "@TaraanaAcademyOfKathak",
    url: "https://www.facebook.com/TaraanaAcademyOfKathak",
  },
  youtube: {
    handle: "Taraana Academy of Kathak",
    url: "https://www.youtube.com/channel/UCsvugBIsm1DEr0j8ouTBR9g",
  },
} as const;

export type Branch = {
  id: string;
  name: string;
  venue: string;
  addressLines: string[];
  area: string;
  mapQuery: string;
};

export const branches: Branch[] = [
  {
    id: "nungambakkam",
    name: "Nungambakkam Branch",
    venue: "Sir Mutha Venkatasubbarao Hall",
    addressLines: [
      "New No. 13, Old No. 7,",
      "Sir Mutha Venkatasubbarao Hall,",
      "Harrington Road, Chetpet,",
      "Chennai, Tamil Nadu, 600031",
    ],
    area: "Nungambakkam / Chetpet",
    mapQuery:
      "Sir Mutha Venkatasubbarao Hall, Harrington Road, Chetpet, Chennai 600031",
  },
  {
    id: "ecr",
    name: "ECR Branch",
    venue: "Tattva Studio",
    addressLines: [
      "Tattva Studio: 3/487, SH 49,",
      "Kazura Garden, Neelankarai,",
      "Chennai, Tamil Nadu – 600115",
    ],
    area: "ECR / Neelankarai",
    mapQuery: "Tattva Studio, Kazura Garden, Neelankarai, Chennai 600115",
  },
];

export type Course = {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  details: string[];
};

export const courses: Course[] = [
  {
    id: "kathak",
    title: "Kathak",
    kicker: "Jaipur & Lucknow Gharana",
    summary:
      "Systematic training in 'Shudh' Kathak — from the first tatkar to full-length stage repertoire.",
    details: [
      "Group classes for all levels and age groups",
      "Personalized one-on-one sessions",
    ],
  },
  {
    id: "hindustani-vocal",
    title: "Hindustani Vocal",
    kicker: "Swara & Raga",
    summary:
      "Voice culture and raga training that deepens a dancer's ear — and stands complete on its own.",
    details: [
      "Group classes for all levels and age groups",
      "Personalized one-on-one sessions",
    ],
  },
  {
    id: "tabla-sitar",
    title: "Tabla / Sitar",
    kicker: "Laya & Taal",
    summary:
      "Instrumental training in the rhythmic and melodic foundations that accompany Kathak.",
    details: [
      "Workshops conducted through the year",
      "One-on-one classes offered on request",
    ],
  },
  {
    id: "yoga",
    title: "Yoga",
    kicker: "Yoga for Dance",
    summary:
      "Yoga for dance is built into every regular class, with dedicated courses for those who want more.",
    details: [
      "Yoga for dance integrated into regular classes",
      "Standalone yoga courses open to all",
    ],
  },
];

export const founder = {
  name: "Shrita Baskar",
  role: "Founder & Artistic Director",
  currentGuru:
    "Shrita currently trains under the guidance of Guru Smt. Nayantara Parpia (disciple of Smt. Yogini Gandhi and Pt. Birju Maharaj).",
  bio: [
    "Shrita Baskar is a Kathak danseuse born and brought up in Dubai. She began training at the age of five under Guru Smt. Ketaki Hazra, a disciple of Smt. Bela Arnab. Being trained in the Jaipur and Lucknow Gharana of Kathak, Shrita earned herself a Senior Diploma in Kathak Dance from the Surabharati Sangeet Parishad, Kolkata, at the age of seventeen.",
    "She has several performances to her credit, including regular recitals for the Diplomatic Corps, the Indian Embassy of various countries and the Festival of India around regions of the Arabian Gulf.",
    "Shrita simultaneously took pleasure in teaching Kathak and semi classical dance to the students of the 'Dubai Centre for Special Needs' and 'Special Needs Families'. Her work with the differently-abled has gained her many more accolades in the United Arab Emirates.",
    "Moving to Chennai in 2011 only made it more opportune for Shrita to regularly attend workshops conducted by Pandit Birju Maharaj and Vidushi Saswati Sen and many other senior dancers. Adept in both Nrtta and Abhinaya, Shrita's performances have been well lauded.",
  ],
};

export const history = [
  "Taraana was founded in 2015 by Kathak danseuse – Shrita Baskar, along with her mother – Vasantha Baskar. A joint vision – Taraana Academy – was born out of a Skype conversation with the rest of the family.",
  "Taraana has evolved into a premier Kathak Academy catering to students of differing backgrounds, ages ranging from 6 to 60.",
  "A Kathak academy in Chennai that focuses on classical dance as a form of therapy; Taraana also facilitates Yoga for Dance and Hindustani Music sessions. Through regular classes, workshops, and events we make training in Kathak available to all keen learners in the city.",
];

export type FacultyMember = {
  name: string;
  initials: string;
  role: string;
  since: string;
  bio: string;
};

export const faculty: FacultyMember[] = [
  {
    name: "Shrita Baskar",
    initials: "SB",
    role: "Founder & Guru",
    since: "Since 2015",
    bio: "Shrita Baskar began her training at the age of five under Guru Smt. Ketaki Hazra, a disciple of Smt. Bela Arnab. Shrita earned herself a Senior Diploma in Kathak Dance from the Surabharati Sangeet Parishad, Kolkata, at the age of seventeen.",
  },
  {
    name: "Asmi Mehra",
    initials: "AM",
    role: "Teacher",
    since: "Teaching since 2020",
    bio: "Asmi has been learning Kathak under the guidance of Shrita Baskar since 2016 and has attended several workshops conducted by Pt. Birju Maharaj, Smt. Durga Arya to name a few. Being one of the most senior dancers of the academy, Asmi also has been teaching students of Taraana Academy since 2020.",
  },
  {
    name: "Dhanya Krishnan",
    initials: "DK",
    role: "Teacher",
    since: "Training since 2017",
    bio: "Dhanya has been receiving her training in Kathak from Shrita Baskar since 2017. She has also attended workshops conducted by Pt. Birju Maharaj, Smt. Saswati Sen, Smt. Durga Arya, and other notable Gurus. Besides teaching at Taraana, she also works as a Content Writer in an IT firm in Chennai.",
  },
  {
    name: "Komal Parmar",
    initials: "KP",
    role: "Teacher",
    since: "Training since 2019",
    bio: "Komal has been learning Kathak under Shrita Baskar since 2019. She has attended workshops conducted by Smt. Durga Arya, Sri. Avenav Mukherjee, Smt. Ragini Maharaj and Smt. Nayantara Parpia. She is known to be one of the most hard working students and now teacher, too. Her passion for Kathak has also been inherited by her daughter who also is a student at Taraana Academy.",
  },
  {
    name: "Varsha Ramesh",
    initials: "VR",
    role: "Teacher",
    since: "Training since 2017",
    bio: "Varsha Ramesh has been learning and training in Kathak under Shrita Baskar since 2017. She is known to bring elegance and poise to every performance. Varsha has participated in workshops led by late Pt. Birju Maharaj, Smt. Durga Arya and many other renowned Gurus. Varsha also works as an accountant for her family firm.",
  },
  {
    name: "Sajani Nair",
    initials: "SN",
    role: "Teacher",
    since: "Training since 2016",
    bio: "Sajani Nair has been learning Kathak, since 2016, under the guidance of Guru Shrita Baskar at Taraana. She has also had the privilege of attending workshops conducted by renowned Gurus such as Pt. Birju Maharaj Ji, Smt. Nayantara Parpia, Smt. Durga Arya, Ragini Maharaj, and Smt. Aditi Mangaldas, further enriching her knowledge and skills. Besides teaching at Taraana, Sajani also works as Programme Lead Manager at Cognizant Tech Solutions.",
  },
  {
    name: "Ananya Krishnan",
    initials: "AK",
    role: "Teacher",
    since: "Training since 2022",
    bio: "Ananya Krishnan has been training under her Guru Shrita Baskar at Taraana since 2022. She has attended workshop conducted by Ms. Nayanthara Parpia. Besides teaching, she is also a counselling psychologist working as a private practitioner.",
  },
  {
    name: "Abilasha Ramasubramanian",
    initials: "AR",
    role: "Teacher",
    since: "Training since 2020",
    bio: "Dr. Abilasha Ramasubramanian is a disciple of Guru Shrita Baskar since 2020. Apart from training in Taraana, she has attended many workshops by renowned artists like Smt. Aditi Mangaldas, Smt. Yogini Gandhi, Smt. Gauri Diwakar, Shri Dheerendra Tiwari, and Ragini Maharaj ji. She has been a part of numerous stage performances since 2021 and cleared ISTD examinations upto Grade 2. Also trained in Bharatanatyam, she has been extremely passionate about learning this art, since childhood. Professionally, an Oral Pathologist, Professor and Head of Academics, from Saveetha Dental College and Hospitals.",
  },
];

export const benefits = [
  "Improve body language",
  "Destress",
  "Develop flexibility",
  "Improve posture and alignment of body",
  "Understand the proper execution of Laya and Taal",
  "Perform on stage in front of audiences; building confidence and self expression",
];

export const eligibility = {
  headline: "Eligibility",
  body: "There is no restriction on maximum age. People of 5 years and more can join these programmes. Beginners as well as those with some experience in Kathak can join these programmes.",
  ageRange: "5 years and above",
};

export const examinations = {
  board: "Imperial Society of Teachers of Dance (ISTD)",
  intro:
    "Taraana is affiliated to the Imperial Society of Teachers of Dance (ISTD) as its examination board. Examinations are offered to our students, but taking them is never compulsory.",
  facts: [
    {
      label: "Examination board",
      value: "Imperial Society of Teachers of Dance (ISTD)",
    },
    {
      label: "Format",
      value: "Practical dance, theory, and stage performance exams",
    },
    {
      label: "Sessions",
      value: "Twice a year — April–May and November–December",
    },
    {
      label: "Attendance",
      value: "In person in Chennai, or remotely from other locations",
    },
    {
      label: "Grades",
      value:
        "Six grades up to the Intermediate Vocational Graded Examinations, plus two further Advanced Levels",
    },
    { label: "Compulsory?", value: "No — examinations are entirely optional" },
  ],
};

export type JourneyStage = {
  index: string;
  title: string;
  body: string;
};

/**
 * The training arc described on the academy's own site: systematic training in
 * the studio, optional graded examinations, and performance onstage.
 */
export const journey: JourneyStage[] = [
  {
    index: "01",
    title: "Foundation",
    body: "Beginners start with tatkar — the footwork that everything else is built on — alongside basic hastak, posture and an ear for taal. No prior experience is expected.",
  },
  {
    index: "02",
    title: "Systematic training",
    body: "A structured progression through the Jaipur and Lucknow gharana repertoire, taught in group classes or one-on-one sessions depending on how you learn best.",
  },
  {
    index: "03",
    title: "Music & body",
    body: "Hindustani vocal training sharpens the ear for laya and raga, while yoga for dance builds the flexibility, posture and alignment the form demands.",
  },
  {
    index: "04",
    title: "Examinations",
    body: "Optional ISTD graded examinations — practical, theory and stage performance — held twice a year for students who want formal certification.",
  },
  {
    index: "05",
    title: "Onstage",
    body: "A strong dancer is created in the studio and a star performer is born onstage. Workshops and events bring students in front of an audience.",
  },
];

export type EventItem = {
  title: string;
  meta: string;
  body: string;
  placeholder: boolean;
};

/**
 * The academy's events page currently lists no published events, so these are
 * explicit placeholders rather than invented programming.
 */
export const events: EventItem[] = [
  {
    title: "[Add event]",
    meta: "[Add date] — [Add venue]",
    body: "[Add event description]",
    placeholder: true,
  },
  {
    title: "[Add event]",
    meta: "[Add date] — [Add venue]",
    body: "[Add event description]",
    placeholder: true,
  },
  {
    title: "[Add event]",
    meta: "[Add date] — [Add venue]",
    body: "[Add event description]",
    placeholder: true,
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  meta: string;
  placeholder: boolean;
};

/** No student testimonials are published by the academy — placeholders only. */
export const testimonials: Testimonial[] = [
  {
    quote: "[Add testimonial]",
    name: "[Add student name]",
    meta: "[Add course & year]",
    placeholder: true,
  },
  {
    quote: "[Add testimonial]",
    name: "[Add student name]",
    meta: "[Add course & year]",
    placeholder: true,
  },
  {
    quote: "[Add testimonial]",
    name: "[Add student name]",
    meta: "[Add course & year]",
    placeholder: true,
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Founder", href: "#founder" },
  { label: "Faculty", href: "#faculty" },
  { label: "Examinations", href: "#examinations" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export const whyTaraana = [
  {
    title: "Shudh Kathak",
    body: "Training grounded in the Jaipur and Lucknow gharanas, taught as a complete classical discipline rather than a set of routines.",
  },
  {
    title: "One studio, one focus",
    body: "The only studio in Chennai dedicated solely to Kathak, Hindustani vocals and yoga — nothing competes for the floor.",
  },
  {
    title: "Dance as therapy",
    body: "The academy approaches classical dance as a form of therapy, drawing on the founder's years of teaching at the Dubai Centre for Special Needs.",
  },
  {
    title: "Ages 6 to 60",
    body: "Students of differing backgrounds, from six to sixty, learn here — in group classes or personalised one-on-one sessions.",
  },
  {
    title: "Music and body together",
    body: "Hindustani vocal, tabla and sitar sit alongside yoga for dance, so rhythm, melody and physical training develop as one.",
  },
  {
    title: "Optional ISTD certification",
    body: "Affiliated to the Imperial Society of Teachers of Dance, with graded examinations twice a year for students who want them.",
  },
];
