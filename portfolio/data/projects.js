// ADD A PROJECT = add one object here. The home page, case-study page and URL are generated automatically.
// Put the cover image in /public/images/ and match the filename below.
//
// CASE STUDY FIELDS:
//   overview, problem, painPoints, solution, features : project story and user needs
//   team, status, duration                           : project context
//   myRole, collaboration, decisions                 : contribution and process
//   screens (optional)                               : array of { src, alt, caption }
//   outcome, reflection                              : result and personal takeaway
// Older projects may continue to use approach, designThinking and keyDecisions.
export const projects = [
  {
    slug: "daily-management-system",
    title: "Daily Management System",
    summary: "One system for the daily management meeting: papercard, face scan attendance, 5Why with an AI bot, and a dashboard for every role.",
    tags: ["Product Design", "Frontend Development", "Dashboard"],
    image: "/images/daily-management-system.png",
    video: "/videos/dm.mp4",
    role: "UI/UX and Frontend",
    company: "OPPO Manufacturing Indonesia",
    year: "2026",
    duration: "6 weeks",
    team: "UI/UX and frontend with one teammate, plus a backend developer",
    status: "Deployed and in use",
    overview: "Daily Management (DM) moved the daily meeting, the papercard and the problem analysis from Excel into one system.",
    owned: "I designed the screens and the multi-role dashboard, and built the frontend with one teammate.",
    evidence: [
      { value: "80+", label: "users in the app, mostly DM members who represent their lines" },
      { value: "5", label: "roles: admin, leader, member, supervisor and HOD" },
      { value: "5", label: "official review meetings, each adding features" },
      { value: "10+", label: "versions, from small to mid updates" }
    ],
    problem: "The DM meeting ran on Excel files that were not in one place. Nobody could see the full DM flow, from preparing the meeting to closing the problem afterwards.",
    painPoints: [
      { title: "Papercards and meetings in Excel", body: "Each team kept its own **Excel file**. Updates were slow and the standard was hard to check.", fix: "**Online papercard** on any device, in real time, updated through PDCA." },
      { title: "Attendance not tracked", body: "There was **no record** of who joined the meeting, from which department, or for how long.", fix: "**Face scan attendance** records who joined, their department and the meeting duration." },
      { title: "No view of the whole flow", body: "Pre-event, during-event and post-event steps lived in **separate places**, so the numbers could not be matched with the standard.", fix: "One **end-to-end flow** from pre-event to post-event, with a **dashboard** for each role." },
      { title: "Abnormal issues got lost", body: "Problems found on the line had **no single place** to be logged, assigned to a PIC and closed with a solution.", fix: "Every abnormal is **recorded** with its solution and PIC. **5Why and PDCA** with an AI bot suggest root causes." }
    ],
    solution: "One end-to-end system that follows the DM flow from pre-event to post-event. Every problem is recorded, assigned to a PIC and closed with a solution, so the same mistake is easier to prevent next time.",
    features: [
      { title: "Real-time papercard", body: "Fill it on any device. It records in real time and can be updated through PDCA.", solves: [1] },
      { title: "Face scan attendance", body: "Attendance, department and meeting duration are captured without a manual sign-in.", solves: [2] },
      { title: "Meeting summary", body: "The summary and the unsolved problems are written in the same place as the meeting.", solves: [3] },
      { title: "5Why and PDCA with an AI bot", body: "The bot suggests root causes, so the analysis starts from a draft instead of a blank page.", solves: [4] },
      { title: "In-app flowchart board", body: "Teams map the process without leaving the system.", solves: [3] },
      { title: "Insightful dashboard", body: "Built for several roles, each with a different goal.", solves: [3, 4] }
    ],
    challenges: [
      { challenge: "A broad scope in six weeks, with many iterations along the way", response: "The team divided the work, and I used Git (pull, push, merge and conflict handling) to keep every change together." }
    ],
    myRole: [
      "Designed the screens and built the frontend with one teammate.",
      "Designed the dashboard and the role views: 16 menus for admin, 7 for leader and 6 for member.",
      "Worked with the backend developer through Git.",
      "Delivered a broad scope in six weeks."
    ],
    collaboration: [
      { title: "Design and frontend together", body: "I designed the screens and built them with one teammate, so design and code stayed in the same conversation." },
      { title: "Backend through Git", body: "The backend developer and I worked in the same repository. I learned to pull, push, merge and resolve conflicts." },
      { title: "Many iterations", body: "The scope was broad and the deadline short, so the design changed many times. Everyone on the team was a team player, which kept the result solid." }
    ],
    decisions: [
      { label: "One system for the whole DM flow", description: "The pain came from the flow being split across files. I organised the product around the pre-event, during-event and post-event steps, so a record made in one step feeds the next." },
      { label: "Face scan for attendance", description: "Manual attendance was the reason nobody tracked it. A face scan records who joined, from which department and for how long, with no extra step." },
      { label: "A papercard that updates with PDCA", description: "The papercard has to work on any device and stay flexible, so teams can change it as their PDCA changes." },
      { label: "The AI suggests, the user decides", description: "In 5Why the bot proposes root causes. The PIC still confirms the cause and records the solution." },
      { label: "Flowchart board inside the app", description: "Mapping a process in another tool breaks the flow of a meeting. The board keeps it inside the system." },
      { label: "A dashboard for each role", description: "The roles have different goals, so each role sees its own view instead of one view for everyone." }
    ],
    iteration: {
      title: "A flowchart type you can change later",
      hook: "Users could not change their flowchart type after publishing. Now they can.",
      beforeShort: "Pick the type on day one. Stuck with it after publishing.",
      afterShort: "Pick it in the edit page. Switch any time.",
      riskShort: "One wrong click could delete someone's work.",
      safeguardShort: "A confirmation modal first. Keep both, or change with consent.",
      problem: "In the first version, users chose the flowchart type, a board or an uploaded image, when they created the document. After publishing, they could only edit in that type. A board could only be edited as a board, and an image could only be replaced with another image. Users had to decide on day one and could not change their mind.",
      feedback: "An admin asked whether the flowchart could be edited, because many updates only needed a change to the flowchart.",
      before: "Choose the type when you create the document. After publishing, you can only edit in that type.",
      after: "Choose the type inside the edit page. After saving, you can switch between board and image whenever you need to.",
      change: "I proposed the fix myself: a more flexible way to create flowchart documents. The type is no longer fixed at the start. Users choose it in the edit page, and after saving they can open edit and change the file type.",
      risk: "Switching the type replaces the old flowchart, so one wrong click could delete someone's work.",
      safeguard: "I added a confirmation modal before the switch. If users want to keep both versions, they create a new document instead of changing the current one. If they still want to change, the old flowchart is deleted with their consent.",
      buttons: [
        { label: "Create new document", color: "Primary green", reason: "It is the safest action, because nothing is lost. If someone decides too fast, they land on the safe choice." },
        { label: "Change anyway", color: "Orange", reason: "It deletes the old flowchart, so the color asks for attention and makes sure the choice is made on purpose." }
      ],
      tradeoff: "Switching now takes one extra step. I accepted that because deleting a flowchart by mistake costs more.",
      screens: [
        { src: "/images/dm-flowchart-before.png", alt: "DM document list with the Add menu open, showing two options: Upload image and Create board", caption: "Type chosen when creating the document, from the Add menu." },
        { src: "/images/dm-flowchart-editor.png", alt: "DM document editor with the Flowchart section showing two buttons: Create board and Upload image", caption: "Type chosen inside the editor. After saving, it can be switched." },
        { src: "/images/dm-flowchart-confirm.png", alt: "Confirmation modal asking to change the flowchart type, with buttons Cancel, Create new document and Change anyway", caption: "Confirmation before switching. Create new document keeps both versions. Change anyway deletes the old flowchart." }
      ]
    },
    feedbackLoops: [
      {
        source: "Leader, during the field trial",
        hook: "Unknown face? Ask if they attend on behalf of someone.",
        feedback: "The first version of the daily meeting blocked members who were not from the line in the meeting. A leader suggested letting everyone attend by face scan and labelling them as guests, because in the field many members cover for someone else's attendance.",
        change: "Every face that is not on the list now gets a modal, with a button to choose whether that person was attending on behalf of someone."
      },
      {
        source: "Head of department (HOD)",
        hook: "HOD said: one focus, no scrolling.",
        feedback: "The leader dashboard should highlight only one thing, keep unrelated information in other tabs, and fit without scrolling.",
        doubt: "I had already designed a dashboard I thought was insightful enough. After this feedback I doubted the redesign, because the page would feel plain, with less information to fill it.",
        change: "I followed the HOD. The leader dashboard is split into tabs, so Inspection Rate has its own tab and Papercard has another. To cover the white space, I made the trend chart larger.",
        tradeoff: "The chart is now long. I still think it is a good choice, because the Detail OK / NG table can show many rows and the chart keeps the page balanced next to it.",
        screen: { src: "/images/dm-leader-dashboard.png", alt: "Leader dashboard with two tabs, Inspection Rate and Papercard. The Inspection Rate tab shows four target cards, a trend chart and an OK and NG table", caption: "Leader dashboard after the change. The Inspection Rate tab is the main focus, and the larger chart fills the space." }
      }
    ],
    outcome: "Deployed and in use by 80+ users. Papercard filling, meetings, attendance, documentation, problem tracking and dashboards now all run in the app. Delivered from mid October to the end of November.",
    reflection: "This project taught me the most. I learned how designers and developers share one codebase, how to build a dashboard that is insightful instead of just full of numbers, and how Git works when several people push to the same repository."
  },
  {
    slug: "return-china",
    title: "Return China",
    summary: "One app and one record for the cross-border material return process, designed and built for six user groups.",
    tags: ["Product Design", "Frontend Development", "Workflow Design"],
    image: "/images/return-china.png",
    video: "/videos/rc.mp4",
    role: "UI/UX and Frontend",
    company: "OPPO Manufacturing Indonesia",
    year: "2026",
    duration: "1 month",
    team: "Me for design and frontend, a backend developer still to join",
    status: "Design and frontend done, backend pending",
    overview: "Return China replaced a manual return process across six user groups with one app and one shared record.",
    owned: "I ran requirements with six user groups, designed the whole app, and built the frontend.",
    evidence: [
      { value: "6", label: "user groups, one shared record" },
      { value: "100+", label: "Figma pages, designed and built as a working frontend" },
      { value: "5", label: "roles saw the app: PIC, PMC, Exim, QC and Return staff" },
      { value: "40%", label: "of the project spent on requirements before designing" }
    ],
    feedbackLoops: [
      {
        source: "A user, during the flow review",
        hook: "Admin can intervene? Only to move an MO back.",
        feedback: "A user corrected my flowchart for the intervene flow. I had Admin able to intervene in a running MO.",
        change: "The flow was narrowed so Admin only helps move an MO back to its previous step. It is still in progress and needs more clarity from users."
      }
    ],
    problem: "Returning material to China crossed many divisions and ran on Excel and chat. Everything was counted by hand and nothing was tracked digitally. The quantity that arrived in China could differ from the quantity sent here, and that caused real problems.",
    painPoints: [
      { title: "Many divisions, one flow", body: "A return crosses **six user groups**: PMC, Warehouse, IQC, Return staff, Exim and Admin. They coordinated through **Excel and chat**.", fix: "**One app** for the full return process. All six groups work in the same system." },
      { title: "Manual handling", body: "**Quantity, weight and photos** were typed into Excel by hand, which invites human error. Entering data on a phone in the field was also hard.", fix: "**Packing and scanning forms** made for mobile, in steps that show only what the user needs." },
      { title: "No digital record", body: "Everything was counted by hand, so the **quantity that arrived in China** could differ from the quantity sent, with nothing to trace it.", fix: "Every item is recorded with **quantity, weight and photo** as evidence for China. A **shared history** and **tracking by MO** let every group, and Admin, see the same record." }
    ],
    solution: "One app that covers the full return process. All six groups work in the same system and see the same history. Admin monitors every flow in real time from one dashboard.",
    features: [
      { title: "Return forms", body: "Input forms that stay easy on desktop and on mobile.", solves: [2] },
      { title: "Packing and scanning", body: "Made for mobile, in steps, so workers enter data while they pack and scan.", solves: [2] },
      { title: "Evidence per item", body: "Quantity, weight and photo are recorded for each item, as evidence when China receives the pack.", solves: [3] },
      { title: "Tracking by MO", body: "Tables that show where each return is, organised by MO. Each MO opens to its list of materials.", solves: [3] },
      { title: "Days in stage", body: "Each MO shows how many days it has been in its stage and its deadline, so users stay on track.", solves: [3] },
      { title: "Shared history", body: "Every group sees the same history and the same data for every step.", solves: [1, 3] },
      { title: "Admin dashboard", body: "Admin maintains each flow and can open any process.", solves: [3] },
      { title: "Light and dark mode", body: "Both modes, with the same navigation in each." }
    ],
    challenges: [
      { challenge: "Six groups with different goals", response: "Requirements took about 40% of the effort. I confirmed each group's flow before designing." },
      { challenge: "Flows that look similar but are not the same", response: "Return staff and IQC both show an MO list with the materials inside, but the actions differ. IQC scans the UPN, its photo, the UPN sticker and the carton sticker. Return staff create cartons, enter the weight and scan the sticker. I drew each flow as a plain language flowchart and checked it with users." },
      { challenge: "Keeping the frontend consistent across roles", response: "Roles use similar components that behave differently. I used AI agents to move faster and kept the components and interactions consistent myself." },
      { challenge: "Admin intervention in a running MO", response: "It started as full intervention and was narrowed to moving an MO back one step. It is still in progress and needs more clarity from users." }
    ],
    myRole: [
      "Gathered requirements from six user groups, about 40% of the effort.",
      "Designed insightful tables and the flow monitoring system.",
      "Designed desktop and mobile forms for packing and scanning.",
      "Built both the UI frames and the interactive frontend with Next.js, React and Tailwind CSS.",
      "Prepared the handover for the backend: application documentation, flowcharts, data fields and the source code."
    ],
    collaboration: [
      { title: "Six groups, six sets of goals", body: "Each group had different goals and a flow that looked similar to the others but was not. I spent about 40% of the project on requirements before designing, mostly in meetings and chats with the PIC who understands the overall flow." },
      { title: "Flowcharts in plain language", body: "I drew each flow as a simple flowchart, so users could confirm it without technical knowledge." },
      { title: "A handover for the backend", body: "The backend and the intervene flow still need a developer. I prepared application documentation, flowcharts, data fields and the source code so that person can continue." }
    ],
    decisions: [
      { label: "Requirements before screens", description: "Similar flows across departments confused the UX. I confirmed each group's flow first, then designed." },
      { label: "Forms in steps", description: "Input forms use a stepper and show only the data needed on that screen, so users do not carry extra mental load." },
      { label: "Mobile for the floor, desktop for the rest", description: "Workers scan with a scanner and take photos on a work phone, and used to retype everything into Excel later. I designed one simple mobile form for that, and a different desktop view for everyone else." },
      { label: "One shared history", description: "Six groups enter data at different steps. One history shows everyone the same record, so nobody has to ask another division what happened." },
      { label: "Tables that follow the MO, inside an accordion", description: "Users track a return by MO, and one MO holds many materials. Each MO is an accordion with its table inside. My first Exim view was a full table. I dropped it so users can see the table clearly." },
      { label: "More information, not less", description: "I added the number of days an MO has been in its stage, plus its deadline, so users always know which MOs are still in progress and how long they have waited." }
    ],
    outcome: "Design and frontend are complete. The app is not live yet because it is waiting for a backend developer, who will also build the intervene flow. The PIC and PO approved the flow, and the demo to the PIC and PMC went well. They said it was enough. The HOD has not seen it yet. After launch I would measure time per return, number of mistakes and returns without a record. Built from mid September to mid October.",
    reflection: "This was my first frontend build in a while. I used AI agents to move faster and kept component design and interaction consistent myself. It taught me to be detailed, to explain a flow in plain language, and to document an app so someone else can continue it."
  },
  {
    slug: "manpower-management-system",
    title: "Manpower Management System",
    summary: "A learning platform that moved operator training, exams and records from Excel into one system for three roles.",
    tags: ["Product Design", "UX Strategy", "Workflow Design"],
    image: "/images/manpower-management-system.jpg",
    role: "UI/UX Design",
    company: "OPPO Manufacturing Indonesia",
    year: "2026",
    duration: "July to mid September",
    team: "Me for UI/UX, one developer",
    status: "Deployed and in use",
    overview: "The LMS moves operator training, exams and skill records from Excel into one platform for Admin, Leader and Operator.",
    owned: "I designed the full flow and the practical exam scheduler, continuing an existing design system.",
    problem: "Operator training ran on Excel files. The data was spread across files, learning depended on a PIC, and no history of an operator's progress was kept.",
    painPoints: [
      { title: "Excel everywhere", body: "Training, exams and data management sat in **separate Excel files** that were not centralised.", fix: "**Data management** in one place: modules, models, lines and users." },
      { title: "Everything depends on the PIC", body: "Learning, practical training and exams all **needed a PIC** at every step.", fix: "**Online learning** with theory and practical exams, and an **automatic certificate**." },
      { title: "No history", body: "Only the Excel files existed, so there was **no history** of an operator's progress over time.", fix: "A **history** of each user's activity, exam score, capability and certificate, and a **skill matrix** on the dashboard." },
      { title: "Practical exams are hard to schedule", body: "Finding a time for each practical exam was **hard to manage by hand**.", fix: "A **scheduler** books practical exams inside the system." }
    ],
    solution: "One platform for data, learning, exams, certificates and history, with three aligned roles: Admin, Leader and Operator. A dashboard shows the skill matrix of each operator.",
    features: [
      { title: "Data management", body: "Modules, models, lines and users in one place.", solves: [1] },
      { title: "Online learning and exams", body: "Learning with theory and practical exams.", solves: [2] },
      { title: "Practical exam scheduler", body: "Practical exams are scheduled in the system instead of by hand.", solves: [4] },
      { title: "Automatic certificate", body: "An online certificate is generated automatically.", solves: [2] },
      { title: "History", body: "Each user's activity, exam score, capability and certificate in one record.", solves: [3] },
      { title: "Skill matrix dashboard", body: "A summary and insight of the system, including every operator's skill matrix.", solves: [3] }
    ],
    challenges: [
      { challenge: "Ambiguous requests", response: "I turned them into flowcharts with users until the flow was clear." },
      { challenge: "An unfamiliar system flow", response: "I asked deeper questions to get the big picture before designing." },
      { challenge: "Detailed calculations that needed confirmation from different users", response: "I confirmed each detail with the users involved." }
    ],
    myRole: [
      "Continued an existing design system and unfinished designs.",
      "Turned unclear requests into flowcharts with users.",
      "Designed the full flow: data, learning, exams, history and dashboard.",
      "Designed the practical exam scheduler."
    ],
    collaboration: [
      { title: "One designer, one developer", body: "I designed and the developer built it. It is deployed and in use." },
      { title: "Continuing someone else's work", body: "I took over a design system and half-finished screens from the previous UI/UX and kept the product consistent." },
      { title: "Confirming with users", body: "The requests were ambiguous and the calculations needed confirmation from different users. I kept asking until the whole flow was clear." }
    ],
    decisions: [
      { label: "Flowchart before screens", description: "I drew the flow with users first, so unclear requests became steps we both agreed on." },
      { label: "Build on the existing design system", description: "The project was already half designed. Continuing it kept the product consistent." },
      { label: "Three roles, one flow", description: "Admin, Leader and Operator see different screens inside one connected flow, so each role does its job without extra steps." },
      { label: "A scheduler for practical exams", description: "Exam time was hard to find, so the system handles the scheduling." },
      { label: "A skill matrix on the dashboard", description: "Leaders need to know who can do what. The dashboard shows each operator's skills at a glance." }
    ],
    outcome: "Deployed and in use. Designed from July to mid September, alongside my other projects.",
    reflection: "Ambiguous requests taught me to ask until the whole flow is clear. I also learned to draw a flowchart before drawing screens, and to stay patient with users."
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
    outcome: "Delivered a high-fidelity Figma prototype and handoff, approved in one review.",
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
        body: "I refined the candidate timeline and created a high-fidelity Figma prototype.",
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
