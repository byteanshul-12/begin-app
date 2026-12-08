import type { JoiningRole } from "@shared";

export const HERO_COPY = {
  line1: "Find the people",
  line2: "closest to your",
  line3Start: "next",
  line3End: "breakthrough.",
  primaryCta: "Join your campus",
  secondaryCta: "See how it works",
  scrollTabTitle: "Why not a group chat?",
  scrollTabSubtitle: "See what happens to the ask",
} as const;

export const GROUP_CHAT_COPY = {
  heading: "Asking in a group chat loses the ask",
  lead: "The people who could help are often nearby. They just never see the message, or cannot tell what is needed.",
  leftTitle: "In a group chat",
  leftMessages: [
    { sender: "You", text: "Does anyone here know design?", isYou: true },
    { sender: "Rohit", text: "Notes for unit 3 please", isYou: false },
    { sender: "Anu", text: "Lost a blue bottle near block C", isYou: false },
    { sender: "Sam", text: "Forwarded: fest passes are open", isYou: false },
    { sender: "Priya", text: "Who has the lab timetable?", isYou: false },
    { sender: "Rohit", text: "Bump, unit 3 notes", isYou: false },
  ],
  leftCaption: "No reply. The ask is buried by evening.",
  rightTitle: "On Begin",
  rightVenture: "Hostel laundry slots",
  rightRole: "Design the booking screen",
  rightMeta: "4 hours a week, your campus first",
  rightReplyAuthor: "Meera, same campus",
  rightReplyText: "I can sketch two layouts by Thursday.",
  rightCaption: "One clear role, seen by people who can do it.",
} as const;

export const PROBLEM_TO_TEAM_COPY = {
  heading: "From a problem to a team",
  lead: "Begin keeps the path short, so a problem on your campus turns into people working on it.",
  step1: {
    title: "Say what you are building",
    body: "Put the problem on a page and open one role, with the hours it needs. Nothing else is required to begin.",
    cardLabel: "Venture page",
    ventureTitle: "Hostel laundry slots",
    ventureProblem:
      "Students wait in the corridor because nobody knows which machine is free.",
    roleTitle: "Design the booking screen",
    roleHours: "4 hours a week",
    roleButton: "Post role",
  },
  step2: {
    title: "Hear from people nearby",
    body: "Begin shows your campus first, then nearby campuses and your city. Replies come from people who can do the thing you asked for.",
    replies: [
      {
        name: "Meera",
        distance: "Same campus",
        quote: '"I can sketch two layouts by Thursday."',
        action: "Accept",
      },
      {
        name: "Kabir",
        distance: "Nearby campus",
        quote: '"I built a booking page last term and can help."',
        action: "Accept",
      },
    ],
  },
  step3: {
    title: "Start building together",
    body: "Accept a request and you have a team, a chat and a shared page. The work starts where the replies left off.",
    cardTitle: "Team formed",
    messages: [
      { sender: "Meera", text: "I will share a sketch tonight.", isYou: false },
      { sender: "You", text: "Great, I will add what we tried so far.", isYou: true },
    ],
    sharedLabel: "Shared page",
    sharedTarget: "Hostel laundry slots",
  },
} as const;

export const KNOW_WHO_COPY = {
  heading: "Know who you are working with",
  lead: "A team only works when you can rely on the people in it. Begin shows what each person has done, so you can decide before you say yes.",
  pillars: [
    {
      title: "Verified college email",
      body: "People join with an address from their college, so you know where they study.",
    },
    {
      title: "Past work you can open",
      body: "A profile shows what someone has made, not only what they say they can do.",
    },
    {
      title: "Contributions that add up",
      body: "Roles filled and milestones finished stay on a person's profile for others to see.",
    },
  ],
  profile: {
    name: "Meera",
    college: "Design, Example College",
    badge: "Verified college email",
    pastWorkLabel: "Past work",
    pastWork: [{ title: "Fest poster kit", tag: "Design" }],
    contributionsLabel: "Contributions",
    contributions: [
      {
        text: "Designed two layouts for Hostel laundry slots",
        time: "3 days ago",
      },
      {
        text: "Wrote interview questions for Canteen queue",
        time: "2 weeks ago",
      },
    ],
    canHelpLabel: "Can help with",
    canHelp: { skill: "Design", hours: "6 hours a week" },
    footnote: "Example profile.",
  },
} as const;

export interface FeatureMenuItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  actionLabel: string;
}

export const WHAT_YOU_CAN_DO_COPY = {
  heading: "What you can do on Begin",
  lead: "Type a slash and pick one. The first release covers finding people and starting together.",
  breadcrumb: "Your campus / New page",
  prompt: "What do you want to do?",
  items: [
    {
      id: "discovery",
      title: "Discovery",
      subtitle: "Find people near you",
      description:
        "Browse people and ventures by your campus, nearby campuses, your city or everyone on Begin.",
      actionLabel: "Say hello",
    },
    {
      id: "profiles",
      title: "Profiles",
      subtitle: "Show what you can do",
      description:
        "Share your past work, weekly hours and campus verification so teams know how you can help.",
      actionLabel: "View profile",
    },
    {
      id: "venture-pages",
      title: "Venture pages",
      subtitle: "Start a venture",
      description:
        "Write down the problem, what you have tried so far and the current stage from Idea to Traction.",
      actionLabel: "Open page",
    },
    {
      id: "open-calls",
      title: "Open calls",
      subtitle: "Ask for help",
      description:
        "Post one clear role with the hours it needs instead of dropping vague asks in a noisy group chat.",
      actionLabel: "Reply",
    },
    {
      id: "messages",
      title: "Requests and messages",
      subtitle: "Talk it over",
      description:
        "Review incoming offers to help, ask follow-up questions and turn an accepted reply into a team chat.",
      actionLabel: "Message",
    },
    {
      id: "verification",
      title: "Verification",
      subtitle: "Prove where you study",
      description:
        "Confirm your college email address so everyone on campus knows they are talking to a real student.",
      actionLabel: "Verify",
    },
  ] satisfies FeatureMenuItem[],
  scopes: [
    { id: "campus", label: "My campus" },
    { id: "nearby", label: "Nearby campuses" },
    { id: "city", label: "My city" },
  ] as const,
  peopleByScope: {
    campus: [
      { name: "Meera", detail: "Design, same campus" },
      { name: "Kabir", detail: "Hardware, nearby campus" },
      { name: "Dev", detail: "Design, same campus" },
    ],
    nearby: [
      { name: "Kabir", detail: "Hardware, nearby campus" },
      { name: "Sana", detail: "Product, nearby campus" },
      { name: "Farhan", detail: "Backend, nearby campus" },
    ],
    city: [
      { name: "Riya", detail: "Research, same city" },
      { name: "Ishaan", detail: "Mobile, same city" },
      { name: "Nisha", detail: "Operations, same city" },
    ],
  },
} as const;

export const STARTED_NEAR_CAMPUS_COPY = {
  heading: "Started near a campus",
  lead: "Each began as a student or campus project. Hover over a book to pull it out. Empty places are for ventures that begin here.",
  books: [
    { id: "google", name: "Google", origin: "Stanford University" },
    { id: "snapchat", name: "Snapchat", origin: "A Stanford class project" },
    { id: "facebook", name: "Facebook", origin: "A Harvard dorm room" },
  ],
  emptyLabel: "Next onboarded venture",
  yourVentureLabel: "Your venture",
  footnote:
    "Logos belong to their owners. These companies are not onboarded on Begin and are not affiliated with it.",
} as const;

export interface VentureExample {
  id: string;
  name: string;
  stage: "Idea" | "Validation" | "Prototype" | "MVP" | "Traction";
  college: string;
  problem: string;
  team: string[];
  openRole: string;
  openHours: string;
  latestUpdate: string;
  updatedAt: string;
}

export const VENTURES_COPY = {
  heading: "Ventures building on begin",
  lead: "Each one has a page where you can read the problem, meet the team and pick up a role.",
  footnote: "Example ventures. Onboarded ones will appear here.",
  stages: ["Idea", "Validation", "Prototype", "MVP", "Traction"] as const,
  ventures: [
    {
      id: "hostel-laundry",
      name: "Hostel laundry slots",
      stage: "Idea",
      college: "Example College / Ventures",
      problem:
        "Students wait in the corridor because nobody knows which machine is free.",
      team: ["Meera", "Dev"],
      openRole: "Design the booking screen",
      openHours: "4 hours a week",
      latestUpdate: "Asked people on two floors",
      updatedAt: "2 days ago",
    },
    {
      id: "tank-watch",
      name: "Tank watch",
      stage: "Prototype",
      college: "Example College / Ventures",
      problem:
        "Hostel blocks run out of water before anyone notices the overhead tank level.",
      team: ["Kabir", "Farhan"],
      openRole: "Build the alert dashboard",
      openHours: "5 hours a week",
      latestUpdate: "Tested ultrasonic sensor on block B",
      updatedAt: "4 days ago",
    },
    {
      id: "canteen-queue",
      name: "Canteen queue",
      stage: "Validation",
      college: "Example College / Ventures",
      problem:
        "Between-class breaks are 15 minutes, and half of that goes to standing at the counter.",
      team: ["Sana", "Riya"],
      openRole: "Map pre-order pickup flow",
      openHours: "3 hours a week",
      latestUpdate: "Timed lunch rush across 3 days",
      updatedAt: "5 days ago",
    },
    {
      id: "notes-bot",
      name: "Notes bot",
      stage: "MVP",
      college: "Example College / Ventures",
      problem:
        "Lecture slides and lab handouts scatter across five chat threads every semester.",
      team: ["Dev", "Ishaan"],
      openRole: "Index department syllabi",
      openHours: "4 hours a week",
      latestUpdate: "Added search for semester 4",
      updatedAt: "1 week ago",
    },
  ] satisfies VentureExample[],
  inTheTeamLabel: "In the team",
  openLabel: "Open",
  openRoleLabel: "Open role",
  openRoleCta: "I can help",
  latestUpdateLabel: "Latest update",
} as const;

export const IN_THEIR_WORDS_COPY = {
  heading: "In their words",
  subtext:
    "Sample reviews. Each will be replaced with a member's own words, shown with permission.",
  quotes: [
    {
      tag: "Founder, Laundry slots",
      before: "“I used to ask in five group chats. Now I ",
      highlight: "write one role,",
      after: " and the replies come from people who can do it.”",
    },
    {
      tag: "Builder, Tank watch",
      before: "“I could ",
      highlight: "read what they had tried",
      after: " before I said yes.”",
    },
    {
      tag: "Designer, poster kit",
      before: "“A folder of club posters was ",
      highlight: "enough",
      after: " to get me onto a product team.”",
    },
    {
      tag: "Founder, Notes bot",
      before: "“Our sensor builder was ",
      highlight: "in the next block.",
      after: " We had simply never met.”",
    },
  ],
} as const;

export const WHAT_BRINGS_YOU_COPY = {
  heading: "What brings you here?",
  lead: "Your first page changes to match. You can switch later.",
  tabs: [
    {
      id: "idea" as const,
      label: "I have an idea",
      cardTitle: "Your venture page",
      cardSubtitle: "Start with the problem. The solution can stay rough.",
      items: [
        "Say what is broken and who it affects",
        "Add what you have tried so far",
        "Write one open role with the hours it needs",
        "Choose whether the page is public or in stealth",
      ],
      cta: "Start your venture page",
    },
    {
      id: "build" as const,
      label: "I can build",
      cardTitle: "Your builder profile",
      cardSubtitle: "Show what you have made and the hours you can give.",
      items: [
        "Link two or three things you have built",
        "Pick the skills you want to use this term",
        "Browse open roles on your campus first",
        "Reply directly with how you would start",
      ],
      cta: "Create your profile",
    },
    {
      id: "curious" as const,
      label: "I am just curious",
      cardTitle: "Your campus feed",
      cardSubtitle: "See what people nearby are trying to fix.",
      items: [
        "Read campus problems in plain language",
        "Follow ventures as they move from Idea to MVP",
        "See which teams are looking for first-time helpers",
        "Jump in whenever a problem catches your eye",
      ],
      cta: "Explore your campus",
    },
  ],
} as const;

export const FAQ_COPY = {
  heading: "Questions people ask first",
  items: [
    {
      question: "What if someone takes my idea?",
      answer:
        "You choose what others see. A venture can stay in stealth while you ask only for the help you need.",
    },
    {
      question: "I have no idea yet. Is this for me?",
      answer:
        "Yes. Most people join to help on a problem someone else noticed, or to explore what is being built nearby.",
    },
    {
      question: "I do not code. Will anyone want me?",
      answer:
        "Teams need design, user interviews, operations, writing and domain knowledge just as much as code.",
    },
    {
      question: "How much time does it take?",
      answer:
        "Every open role lists the weekly hours upfront—often 3 to 6 hours a week—so it fits around classes.",
    },
    {
      question: "Can people see where I am?",
      answer:
        "No live location is ever shown. People only see your verified college name and campus distance.",
    },
  ],
} as const;

export const PULL_UP_A_CHAIR_COPY = {
  heading: "Pull up a chair.",
  lead: "Find your people and build your thing, starting inside your own campus gate.",
  roleLabel: "I am joining as a",
  roles: [
    { id: "founder" as JoiningRole, label: "Founder" },
    { id: "builder" as JoiningRole, label: "Builder" },
    { id: "curious" as JoiningRole, label: "Curious" },
  ],
  emailPlaceholder: "Your email address",
  submitLabel: "Join begin",
  footnote: "Use your college email so people know where you study.",
  seatBadge: "Your seat",
} as const;

export const TIMELINE_COLUMNS_COPY = {
  eyebrow: "After you join",
  columns: [
    {
      title: "On day one",
      body: "Pick your campus and say what you are good at and how many hours you can give.",
    },
    {
      title: "In your first week",
      body: "Open one role, or reply to one, and read what comes back from people nearby.",
    },
    {
      title: "When a reply fits",
      body: "Accept it and you have a chat and a shared page to start from.",
    },
  ],
} as const;

export const CLOSING_PANORAMA_COPY = {
  heading: "What will you begin?",
  lead: "Hover over a spot on campus to hear what people need there.",
  sublead: "Example people and places.",
  cta: "Join your campus",
  linkColumns: [
    {
      heading: "Product",
      links: [
        { label: "How it works", target: "how-it-works" },
        { label: "Ventures", target: "ventures" },
        { label: "Trust", target: "trust" },
      ],
    },
    {
      heading: "Start",
      links: [
        { label: "Pick your start", target: "what-brings-you" },
        { label: "Join", target: "pull-up-a-chair" },
      ],
    },
    {
      heading: "Trust",
      links: [
        { label: "Privacy", target: "trust" },
        { label: "Common questions", target: "questions" },
      ],
    },
  ],
  spots: [
    {
      id: "hostel",
      label: "Meera at the hostel",
      need: "Needs a booking screen for hostel laundry slots.",
    },
    {
      id: "library",
      label: "Riya at the library",
      need: "Mapping quiet seats and past exam papers.",
    },
    {
      id: "canteen",
      label: "Farhan at the canteen",
      need: "Cutting the 15-minute lunch counter queue.",
    },
    {
      id: "lab",
      label: "Kabir at the lab",
      need: "Testing low-cost water level sensors.",
    },
    {
      id: "gate",
      label: "You, at the gate",
      need: "Ready to turn a campus problem into a team.",
    },
  ],
} as const;
