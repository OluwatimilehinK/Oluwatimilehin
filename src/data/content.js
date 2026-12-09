// All page content lives here so sections stay purely presentational.

export const profile = {
  name: "Oluwatimilehin Kazeem",
  role: "Software Engineer",
  focus: "Frontend · React",
  location: "Based in Nigeria",
  email: "Oluwatimilehinkazeem43@gmail.com",
  phone: "+234 906 125 6457",
  phoneHref: "tel:+2349061256457",
  resume: "/Oluwatimilehin.pdf",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/OluwatimilehinK" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/oluwatimilehin-kazeem-9a9470323" },
  { label: "X", href: "https://x.com/Oluwatimil49411" },
];

// Each project row scrolls sideways through `images` (add more screenshots to a project to fill its row).
export const projects = [
  {
    slug: "Brain Build",
    title: "Brain Build (Personal project)",
    tagline: "Live trivia for any crowd",
    description:
      "Brain Build is an interactive trivia game that lets players compete against friends in real-time multiplayer sessions or challenge AI opponents in solo mode. Built with Next.js and Supabase, it features live score updates, countdown timers, randomised questions, and a live leaderboard for an engaging gaming experience.",
    images: ["/projects/Brain-build.png"],
    tags: ["Next.js", "Tailwind CSS", "supabase"],
    link: "https://brain-build-tawny.vercel.app/",
    github: "https://github.com/OluwatimilehinK/Graduation-trivia",
  },
  {
    slug: "tirlun-ai",
    title: "tirlun.ai",
    tagline: "AI for farm operations and workforce training",
    description:
      "Tirlun.ai is an agritech company that uses artificial intelligence to improve farm operations and workforce training. Its platform lets agricultural businesses create structured training systems, manage teams, and digitize farm processes.",
    images: ["/projects/tirlun.ai.png"],
    tags: ["Next.js", "Tailwind CSS", "tawk.to"],
    link: "https://tirlun.ai/",
  },
  {
    slug: "crypto-tracker",
    title: "Crypto Tracker (Personal project)",
    tagline: "Real-time crypto prices and market trends",
    description:
      "A crypto tracking platform that lets users monitor real-time prices, market trends, and key data for top cryptocurrencies like Bitcoin and Ethereum.",
    images: ["/projects/cryptoTracker.png"],
    tags: ["React", "Tailwind CSS"],
    link: "https://crypto-tracker-seven-azure.vercel.app/",
    github: "https://github.com/OluwatimilehinK/crypto-tracker",
  },
  {
    slug: "fortini-careguard",
    title: "Fortini Careguard",
    tagline: "Cyber security training for UK care staff",
    description:
      "Role-based cyber security training designed for UK care sector staff. Practical, accessible, and CQC-ready, from care assistants to board directors.",
    images: ["/projects/fortini.png"],
    tags: ["React", "Tailwind CSS"],
    link: "https://fortinicareguard.buildupng.com/",
    github: "https://github.com/BuildUpInstitute/fortini-care-guard-user-frontend",
  },
  {
    slug: "justpartygames",
    title: "JustPartyGames",
    tagline: "Party games for friends and family",
    description:
      "An interactive web app with fun, easy-to-play party games for friends, families, and social gatherings, designed to keep everyone entertained anytime, anywhere.",
    images: ["/projects/justParty.png"],
    tags: ["React", "Tailwind CSS"],
    link: "https://justpartygames.buildupng.com/",
    github: "https://github.com/BuildUpInstitute/just-party-games-user-frontend",
  },
  {
    slug: "astrolens",
    title: "AstroLens (Personal project)",
    tagline: "NASA's astronomy picture of the day",
    description:
      "A web app displaying daily space images and information using NASA's Astronomy Picture of the Day API.",
    images: ["/projects/project3.png"],
    tags: ["React", "NASA APOD API", "Tailwind CSS"],
    link: "https://apodproject.vercel.app/",
    github: "https://github.com/OluwatimilehinK/Nasa-react-app",
  },
  {
    slug: "codeflow-ai",
    title: "CodeFlow AI (Personal project)",
    tagline: "Learn programming, interactively",
    description:
      "An interactive coding platform for learning programming concepts, roadmaps, and data structures, and for solving practice problems.",
    images: ["/projects/project4.png"],
    tags: ["Next.js", "Socket.io", "MongoDB", "Redis"],
    link: "https://code-flow-rosy.vercel.app/",
    github: "https://github.com/OluwatimilehinK/CodeFlow",
  },
];

export const experiences = [
  {
    period: "2025 — 2026",
    role: "Intern Frontend Engineer",
    company: "Trinixbyte Solutions Limited",
    description:
      "Interning as a frontend engineer, gaining hands-on experience with modern web technologies and contributing to real-world projects.",
    current: true,
  },
  {
    period: "2020 — 2022",
    role: "Frontend Instructor",
    company: "Gide Tech Software Educational Consult",
    description:
      "Taught frontend development to a cohort of 20 students. Created the curriculum and hands-on projects to reinforce learning.",
    current: false,
  },
];


export const intro =
  "I'm a software engineer specializing in React and JavaScript. I build everything from sleek landing pages to complex web applications, bringing ideas to life through clean code and thoughtful design.";

export const strengths = [
  {
    title: "Clean code",
    description: "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    title: "Performance",
    description: "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    title: "Collaboration",
    description: "Working closely with designers and teams to bring ideas to life.",
  },
];

// About page headline (taken from the closing lines of the bio; edit freely).
export const aboutHeadline = {
  lines: ["Learn. Unlearn. Build. Eat.", "Sleep. Repeat."],
  sub: "Still growing, still building.",
};

// Rows under the headline. Add a `period` (e.g. "2019 – 2024") to show dates on the right.
export const education = [
  { title: "Cyber Security Science", place: "LAUTECH", period: "2020 – 2025" },
  { title: "Web development", place: "SQI College of ICT", period: "2023 – 2024" },
  { title: "Frontend development", place: "BuildUpNG", period: "2025 – 2026" },
  { title: "Software development", place: "TS Academy", period: "2026 - Present" },
];

// Two picture frames on the About page: one after the 3rd paragraph, one at the end of the story.
// Leave as null for an empty frame, or set to an image path like "/about-1.jpg".
export const aboutImages = [null, null];

export const bio = [
  "I studied Cyber Security Science at Ladoke Akintola University of Technology (LAUTECH). Interestingly, while my academic journey was focused on cybersecurity, I found myself becoming increasingly drawn to software development, particularly frontend development. I wanted to understand how the websites and applications I interacted with every day were built, and eventually, I wanted to be able to build them myself.",
  "Getting started wasn't exactly easy. I had to figure things out, learn new technologies, and navigate the challenges that came with trying to build a career in tech. There were financial limitations, moments of uncertainty, and times when moving forward wasn't as straightforward as I wanted. I couldn't always afford the resources or opportunities I needed, but I kept learning and looking for ways to improve. I applied for a scholarship at SQI College of ICT and was awarded a 58% tuition scholarship covering the first three levels of the programme (six months). It was an opportunity I was grateful for, and I began developing my frontend skills more intentionally. However, balancing the programme with my university studies became difficult, and my academic performance began to suffer. Unfortunately, I was only able to attend for three months before withdrawing from the programme.",
  "One opportunity that changed a lot for me was BuildUpNG. On my birthday, September 19, I received a full scholarship worth ₦500,000 to join its frontend development programme. It was more than just a scholarship; it was an opportunity to grow, learn, and prove to myself what I could do. During the programme, I was named Student of the Week, became part of the Cohort 1 Graduation Planning Committee, and eventually emerged as the team lead and frontend lead for our five-person capstone project, BuildUp Music. That experience taught me a lot about collaboration, leadership, problem-solving, and building products with other people.",
  "Since then, I've worked on different projects, including Crypto Tracker, Eat-n-Split, Memory Card Game, JustPartyGames, and Fortini Care Guard. I've also gained professional experience working with development teams, including Supreme_io, Gide-Tech, and Tirlun.ai. At Gide-Tech, I've had the opportunity to facilitate and teach frontend development, while my work at Tirlun has given me further exposure to building applications with technologies like Next.js and Tailwind CSS.",
  "Today, I work primarily with React, Next.js, JavaScript, and TypeScript. I enjoy taking ideas and designs and turning them into responsive, functional interfaces. But beyond the technologies, I'm still that curious person who wants to understand how things work, learn something new, and become better at what I do.",
  "My journey hasn't been a straight line, and I certainly haven't figured everything out. I've had to learn, unlearn, start again, and make the most of opportunities that came my way. I'm still growing, still exploring, and still building. And honestly, that's one of the things I enjoy most about this journey.",
];

// Logos come from the devicon CDN.
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
export const tools = [
  { name: "JavaScript", logo: `${DEVICON}/javascript/javascript-original.svg` },
  { name: "TypeScript", logo: `${DEVICON}/typescript/typescript-original.svg` },
  { name: "React", logo: `${DEVICON}/react/react-original.svg` },
  { name: "Next.js", logo: `${DEVICON}/nextjs/nextjs-original.svg` },
  { name: "Tailwind CSS", logo: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
  { name: "Figma", logo: `${DEVICON}/figma/figma-original.svg` },
  { name: "Git", logo: `${DEVICON}/git/git-original.svg` },
  { name: "GitHub", logo: `${DEVICON}/github/github-original.svg` },
  { name: "Vercel", logo: `${DEVICON}/vercel/vercel-original.svg` },
];

export const stack = [
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Motion",
  "Figma",
  "Git",
  "GitHub Actions",
  "Vercel",
];
