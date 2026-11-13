// ADD A PROJECT = add one object here. The home page, case-study page and URL are generated automatically.
// Put the cover image in /public/images/ and match the filename below.
//
// DESIGN THINKING SECTIONS — fill in each field:
//   overview   : 1–2 sentence project description shown at the top of the case study
//   problem    : who the users are and what pain point existed
//   approach   : your process — research, ideate, prototype
//   outcome    : what shipped, metrics, learnings
//   designThinking: array of { stage, emoji, title, body } — the 5 DT stages
//   keyDecisions  : array of { label, description } — 2–4 pivotal choices
//   reflection    : honest personal takeaway
export const projects = [
  {
    slug: "e-learning-application",
    title: "E-Learning Application",
    summary: "I turn complex workflows into clear screens people can use, even without much tech experience.",
    tags: ["Product Design", "UX Strategy", "Workflow Design"],
    image: "/images/e-learning-application.png",
    role: "UI/UX Designer Intern",
    company: "OPPO Manufacturing Indonesia",
    year: "2026",
    duration: "3 months",
    overview:
      "A training platform for factory teams to find lessons, track progress, and manage certifications.",
    problem:
      "Training was spread across manuals, messages, and spreadsheets. It was hard to find lessons and track who was certified.",
    approach:
      "I explored the problem with empathy, then shaped and refined the flows as I learned more. User needs, design thinking, and developer input guided each decision. I reused the existing design system.",
    outcome:
      "Designed 40+ screens for lessons, quizzes, onboarding, and trainer tools, using familiar patterns to make each step easy to follow.",
    designThinking: [
      {
        stage: "01",
        title: "Empathise",
        body: "I considered users’ daily tasks and comfort with technology.",
      },
      {
        stage: "02",
        title: "Make sense of the request",
        body: "I broke down unclear requests into user needs and simple steps.",
      },
      {
        stage: "03",
        title: "Iterate with the team",
        body: "I refined the flows as I learned more and discussed what was practical with developers.",
      },
    ],
    keyDecisions: [
      {
        label: "Make the next action clear",
        description:
          "I turned complex requests into simple, clear steps.",
      },
      {
        label: "Use familiar patterns",
        description:
          "I used the existing design system, not a new one.",
      },
      {
        label: "Balance user needs with feasibility",
        description:
          "I balanced user needs with developer feedback and build constraints.",
      },
    ],
    reflection:
      "I use empathy, design thinking, and developer input to make complex work easier to use and build.",
  },
  {
    slug: "manufacturing-workflow-system",
    title: "Manufacturing Workflow Management System",
    summary: "Designed and built web and mobile tools for production tracking, materials, and quality checks.",
    tags: ["Frontend Development", "Product Design", "UX Strategy"],
    image: "/images/manufacturing-workflow-system.png",
    video: "/videos/rc-web.mp4",
    role: "UI/UX Designer Intern",
    company: "OPPO Manufacturing Indonesia",
    year: "2026",
    duration: "4 months",
    overview: "Web and mobile tools for production status, materials, and quality checks.",
    problem: "Teams tracked orders, materials, and quality issues in separate systems. Updates were hard to share.",
    approach: "I mapped handoffs, designed a status layer over the existing ERP, then built responsive screens and React components.",
    outcome: "Delivered 14 workflows across web and mobile. Supervisors reported fewer status-check calls during the pilot.",
    designThinking: [
      {
        stage: "01",
        title: "Understand the work",
        body: "I observed production teams and mapped where updates and handoffs broke down.",
      },
      {
        stage: "02",
        title: "Focus the problem",
        body: "Current system caused too many human error and the flow are untrackable.",
      },
      {
        stage: "03",
        title: "Find a practical fix",
        body: "A digitalisation of current manual flow to reduce human error and track all flow in real-time.",
      },
      {
        stage: "04",
        title: "Design and build",
        body: "I designed simple web and mobile screens, then refined the status timeline in React.",
      },
    ],
    keyDecisions: [
      {
        label: "Straightforward and simple",
        description:
          "I design each flow focus on their own task. To reduce cognitive load, I remove all unnecessary information, components, and data to help user understand their tasks better.",
      },
      {
        label: "Mobile-first for floor workers",
        description:
          "I designed mobile screens for floor teams and desktop views for supervisors.",
      },
    ],
    reflection:
      "Building the interface helped me balance user needs with what developers could build.",
  },
  {
    slug: "hiring-management-system",
    title: "Hiring Management System",
    summary: "Designed a recruiting dashboard to track candidates, jobs, and placements.",
    tags: ["Product Design", "Prototyping", "UX Strategy"],
    image: "/images/hiring-management-system.png",
    role: "UI/UX Developer Intern",
    company: "PT Siaga Abdi Utama",
    year: "2025",
    duration: "3 months",
    overview: "A platform for recruiters to manage candidates, jobs, and placements.",
    problem: "Candidate details lived across spreadsheets, email, and a basic CRM. Reports took hours to prepare.",
    approach: "I spoke with 5 recruiters and 2 HR managers, reviewed their workflow, and prototyped the key tasks.",
    outcome: "Delivered a 55+ screen Figma prototype and handoff, approved in one review.",
    designThinking: [
      {
        stage: "01",
        title: "Understand recruiters",
        body: "I spoke with 5 recruiters and 2 HR managers, then mapped the candidate journey.",
      },
      {
        stage: "02",
        title: "Set the goal",
        body: "Recruiters needed one place to check a candidate’s status.",
      },
      {
        stage: "03",
        title: "Explore layouts",
        body: "I explored candidate views and chose a pipeline and a table.",
      },
      {
        stage: "04",
        title: "Prototype",
        body: "I refined the candidate timeline and created a 55+ screen Figma prototype.",
      },
      {
        stage: "05",
        title: "Improve navigation",
        body: "Feedback showed users needed to switch recruiter views, so I added a switcher.",
      },
    ],
    keyDecisions: [
      {
        label: "Kanban + table dual view",
        description:
          "I used a pipeline for daily work and a table for bulk tasks and reports.",
      },
      {
        label: "Client-facing portal scope",
        description:
          "I focused the first release on recruiters and left the client portal for later.",
      },
      {
        label: "Design system from the start",
        description:
          "A shared component library made later brand updates faster.",
      },
    ],
    reflection:
      "I learned to balance the daily needs of recruiters with the needs of HR clients.",
  },
  {
    slug: "multi-service-website",
    title: "Multi-service Website",
    summary: "Brought four HR products together in one clear, consistent website.",
    tags: ["Brand Alignment", "UI Design", "Visual Consistency"],
    image: "/images/multi-service-website.png",
    role: "UI/UX Developer Intern",
    company: "PT Siaga Abdi Utama",
    year: "2025",
    duration: "2 months",
    overview: "A website for four HR products: payroll, hiring, performance, and engagement.",
    problem: "Four products had different styles and messages, making the brand feel split.",
    approach: "I reviewed the products and created shared page layouts with a distinct look for each.",
    outcome: "Delivered 12 desktop and mobile pages plus reusable web components.",
    designThinking: [
      {
        stage: "01",
        title: "Understand the brand",
        body: "I reviewed product materials and sales feedback. Customers could not see how the products connected.",
      },
      {
        stage: "02",
        title: "Set the direction",
        body: "The site needed to show four products as one platform.",
      },
      {
        stage: "03",
        title: "Explore ideas",
        body: "I explored ways to balance one shared brand with each product’s identity.",
      },
      {
        stage: "04",
        title: "Build the pages",
        body: "I used shared layouts and components to keep the pages consistent.",
      },
      {
        stage: "05",
        title: "Check clarity",
        body: "I refined the main headline to make the platform easier to understand.",
      },
    ],
    keyDecisions: [
      {
        label: "Shared layout scaffolding",
        description:
          "I kept the page structure consistent so each product was easy to explore.",
      },
      {
        label: "Colour accent per product",
        description:
          "I gave each product its own character while keeping the brand consistent.",
      },
    ],
    reflection:
      "I learned that consistent design helps teams explain products and work faster.",
  },
];
