export const profile = {
  name: "Rebecca Mansjhur",
  tagline: "Junior product designer with software engineering background",
  heroLine: "At OPPO, two of the products I designed are in use. At PT Siaga Abdi Utama, I designed internal and client based products that moved into development, but I no longer track their usage.",
  intro: [
    "I’m a software engineering student and product designer. I overthink, so users don't have to.",
    "All my experience in design thinking leads me not just to solve problems, but to think through every possible way to make users comfortable.",
  ],
  location: "Banten, Indonesia",
  email: "rebeccamnsjh@gmail.com",
  links: {
    LinkedIn: "https://www.linkedin.com/in/rebecca-mansjhur-248ba532b",
    Behance: "https://www.behance.net/ecamns",
    WhatsApp: "https://wa.me/6282346301108", // wa.me needs country code 62, no leading 0
  },
  resumeUrl: "https://drive.google.com/file/d/1gwl6doQJfV1F4Tz1m7SLxNNIcxqqOqY4/view",
  skills: {
    Design: ["Figma", "UI/UX Design", "Prototyping", "Design Thinking", "Design Systems", "User Research"],
    Engineering: ["Next js", "Python", "HTML / CSS / JS", "Java", "SQL"],
    "Data & ML": ["Machine Learning", "Deep Learning"],
    Tools: ["Power BI", "Git / GitHub", "Notion"],
  },
  skillGroups: {
    headline: "A designer who can build it.",
    support: "I studied software engineering, so I know how a design gets built, and I can build it myself.",
    groups: [
      {
        key: "design",
        label: "Design",
        tag: "My main role",
        proof: "Used on all three OPPO products.",
        skills: ["Figma", "UI/UX Design", "Prototyping", "Design Thinking", "Design Systems", "User Research"]
      },
      {
        key: "build",
        label: "Build",
        tag: "My twist",
        proof: "I built the frontend of two OPPO products, so I design with the code in mind.",
        skills: ["Next.js", "React", "Tailwind CSS", "HTML / CSS / JS", "Git / GitHub", "Python", "Java", "SQL"]
      },
      {
        key: "data",
        label: "Data and machine learning",
        tag: "Growing interest",
        proof: "I am interested in data analysis and machine learning, and I have started with a CNN project, a research paper and AWS training.",
        skills: ["Machine Learning", "Deep Learning", "Power BI"],
        work: ["Pneumonia Detection with CNN (2024)", "NASA Acronym Expansion, NMT/SMT research paper (2024)", "AWS Machine Learning Training (Jul 2025)"]
      }
    ]
  },
  experience: [
    { period: "Jul to Dec 2026", role: "UI/UX Developer Intern", org: "OPPO Manufacturing Indonesia", points: [
      "Designed internal manufacturing products from research and flowcharts to frontend in Next.js.",
      "Worked with developers on three products: Daily Management System, Return China and Manpower Management System.",
      "Two are in use. The Return China frontend is complete and waits for a backend developer."
    ] },
    { period: "Feb 2025 – Feb 2026", role: "UI/UX Developer Intern", org: "PT Siaga Abdi Utama", points: [
      "Designed high-fidelity screens and prototypes across mobile, web, and tablet, translating BRD into clear user flows.",
      "Worked with stakeholders and developers to align user needs, technical feasibility, and business goals.",
      "Improved existing designs for usability and clarity, with structured documentation and QA validation." ] },
    { period: "2023 – 2024", role: "Coordinator Assistant", org: "Bersama Dalam Musik", points: ["Designed Instagram feed posts, visual backgrounds, and event posters for the organization's annual events."] },
    { period: "May 2024", role: "Environmental Conservation Volunteer", org: "Tzu Chi Foundation", points: ["Joined sustainability sessions and waste sorting for recycling."] },
    { period: "2022 – 2023", role: "Community Engagement Volunteer", org: "Tangan Kasih Foundation", points: ["Organized outreach sessions at an orphanage on bullying awareness, tolerance, and citizenship."] },
  ],
  education: { period: "2022 – Present", school: "Bina Nusantara University", degree: "Computer Science, Software Engineering" },
  extras: ["NASA Acronym Expansion, NMT/SMT research paper (2024)", "Pneumonia Detection with CNN (2024)", "Foundation C# with Microsoft, freeCodeCamp (Jul 2025)", "AWS Machine Learning Training (Jul 2025)"],
};
