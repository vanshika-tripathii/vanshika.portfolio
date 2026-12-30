export const profile = {
  name: 'Vanshika Tripathi',
  handle: 'vanshika',
  role: 'Software Engineer',
  location: 'Gurugram, Haryana',
  summary:
    'Full-stack developer with a passion for crafting robust web applications. Proficient in both front-end and back-end technologies.',
  email: 'vanshikatripathi657@gmail.com',
  phone: '+91 9315873810',
  github: 'https://github.com/vanshika-tripathii',
  linkedin: 'https://www.linkedin.com/in/vanshika-tripathi-5a9737266/',
}

export const experience = [
  {
    company: 'Cloudhire',
    title: 'Software Engineer Intern → Software Development Engineer I (Full-time)',
    period: "Nov'25 – Present",
    stack: ['Node.js', 'Express.js', 'React', 'MongoDB', 'OpenAI', 'Claude', 'WebRTC', 'WebSockets', 'Deepgram', 'Twilio', 'WhatsApp API (WAPI)', 'Workers & Queues', 'AWS', 'Mixpanel'],
    points: [
      'Built an AI Interview Platform running live audio interviews over WebRTC with WebSockets and Deepgram STT.',
      'Used OpenAI for adaptive interview questions and automated candidate evaluations on Node.js services on AWS.',
      'Built the AI Outbound Dialer with WhatsApp API (WAPI) and OpenAI for real-time, human-like prospect conversations.',
      'Architected its calling system with Twilio, workers and queues, and scaled it to 1000+ concurrent calls.',
      'Own end-to-end OpenAI and Claude LLM integrations that power conversational AI and automate decisions in workflows.',
      'Implemented Mixpanel analytics for event tracking and user-behavior insights to improve product engagement.',
    ],
  },
]

experience.push({
  company: 'Edvi',
  title: 'Full Stack Developer Intern',
  type: 'Remote',
  period: "Jun'25 – Oct'25",
  points: [
    'Built a full-stack AI code reviewer returning real-time reviews and suggestions with React, Node.js and the OpenAI API.',
    'Tested, debugged and deployed it to production on Vercel and Railway.',
  ],
})

export const projects = [
  {
    slug: 'stealth-dialer',
    name: 'Stealth Dialer',
    tagline: 'AI-Powered Recruiter Calling Platform',
    stack: ['Node.js', 'React', 'Twilio Voice SDK', 'OpenAI GPT-4o', 'LLM-as-a-Judge', 'Prompt Engineering', 'MongoDB'],
    points: [
      'Built a stealth dialer in the recruiter dialer for manual outbound calls via Twilio Voice SDK.',
      'Generated post-call transcripts via Twilio and concise OpenAI GPT-4o call summaries for recruiters.',
      'Built an LLM-as-a-Judge evaluation engine with prompt-engineered rubrics and structured outputs to score candidates.',
    ],
  },
  {
    slug: 'ai-outbound-dialer',
    name: 'AI Outbound Dialer',
    tagline: 'Real-Time Voice AI Platform',
    stack: ['Node.js', 'OpenAI', 'Twilio', 'WhatsApp API (WAPI)', 'Workers & Queues', 'MongoDB'],
    points: [
      'Built a real-time AI calling system handling 1000+ concurrent calls via a worker-and-queue architecture, with Twilio for phone provisioning.',
      'Integrated OpenAI for natural real-time conversations and WhatsApp API (WAPI) for multi-channel automated outreach.',
    ],
  },
  {
    slug: 'ai-interview-platform',
    name: 'AI Interview Platform',
    tagline: 'Real-Time AI Interviewer',
    stack: ['WebRTC', 'OpenAI', 'Deepgram (STT)', 'WebSockets', 'AWS', 'Node.js', 'Express.js'],
    points: [
      'Built an AI-powered interview platform conducting live audio interviews over WebRTC, with WebSockets enabling low-latency real-time communication between candidate and AI interviewer.',
      'Integrated Deepgram for streaming speech-to-text and OpenAI GPT-4o Realtime for live conversational interviews.',
      'Built scalable Node.js and Express.js backend services deployed on AWS, handling media streaming, session management, and interview transcripts.',
    ],
  },
]

export const education = {
  degree: 'B.Tech (Information Technology)',
  institute: 'Ajay Kumar Garg Engineering College, Ghaziabad',
  period: '2022 – 2026',
  cgpa: '8.9/10',
}

export const skills = {
  languages: ['JavaScript', 'TypeScript', 'Python', 'C++', 'Java (basics)', 'SQL', 'MySQL', 'React', 'Tailwind CSS', 'OOP', 'DBMS'],
  'frameworks & tools': ['Next.js', 'Node.js', 'Express.js', 'MongoDB', 'OpenAI', 'AWS', 'WebSockets', 'REST APIs', 'Git', 'GitHub', 'Figma', 'Canva'],
}

export const achievements = [
  'Participated in Flipkart Grid 7.0 and got shortlisted among the individuals.',
  'Secured a top-5 position in the internal college round of Smart India Hackathon (SIH) 2024, demonstrating innovative problem-solving and teamwork skills.',
  '2★ rated on CodeChef and achieved a maximum rating of 1009 on Codeforces across multiple programming contests.',
]

// Hero and tech stack panels. Leave a link empty to hide its button.
export const links = {
  resume: '/Vanshika_Tripathi_Resume.pdf',
  booking: '', // e.g. a Cal.com link
}

export const stack = ['React', 'Node.js', 'Python', 'OpenAI', 'Claude', 'WebRTC', 'Twilio', 'Deepgram', 'MongoDB', 'AWS']

// Order and pictures of the case studies. The pictures are illustrations with made-up data, see scripts/screens.html
export const caseStudies = [
  { slug: 'ai-interview-platform', art: 'interview' },
  { slug: 'ai-outbound-dialer', art: 'dialer' },
  { slug: 'stealth-dialer', art: 'stealth' },
].map((c) => ({ ...c, ...projects.find((p) => p.slug === c.slug) }))

export const aiWork = [
  {
    title: 'Voice AI',
    art: 'mic',
    points: ['Live audio interviews over WebRTC and WebSockets', 'Streaming speech-to-text with Deepgram', 'AI phone calls through Twilio, 1000+ at once'],
  },
  {
    title: 'LLM systems',
    art: 'verdict',
    points: ['OpenAI and Claude integrations, owned end to end', 'LLM-as-a-Judge scoring with rubrics and structured outputs', 'Post-call summaries with GPT-4o'],
  },
  {
    title: 'AI-assisted coding',
    art: 'robot',
    points: ['Building with Claude Code, GitHub Copilot and Cursor', 'Every generated change reviewed before release', 'Automated tests to catch issues early'],
  },
]

export const results = [
  { value: '1000+', label: 'concurrent AI calls handled' },
  { value: 'IEEE paper', label: 'accepted at iSmartComp 2026' },
  { value: 'Top 5', label: 'in the college round of Smart India Hackathon 2024' },
  { value: 'Flipkart Grid 7.0', label: 'shortlisted' },
  { value: '2★ CodeChef', label: 'and 1009 max rating on Codeforces' },
]

export const sideProjects = [
  {
    shots: ['reviewer-result', 'reviewer-github'],
    alt: 'Screenshots of AI Code Reviewer finding a security bug and connecting to GitHub',
    name: 'AI Code Reviewer',
    tagline: 'Automated pull request review',
    text: 'Paste code or pick an open GitHub pull request, and it finds bugs, security and performance issues with line-level explanations and before/after fixes.',
    stack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Claude API', 'GitHub Apps'],
    live: 'https://ai-code-reviewer-v2.netlify.app/',
    code: '', // the repo is private. Add its link here once it is public
  },
  {
    shots: ['air-draw', 'air-press', 'air-erase'],
    alt: 'Screenshots of Air Canvas: a tracked hand drawing a line in the air, selecting and erasing',
    name: 'Air Canvas',
    tagline: 'Hand gesture drawing with an AI maths solver',
    text: 'Draw in the air with a finger. It tracks 21 points on your hand in the browser, turns gestures into draw, select, erase and pause, and solves handwritten maths step by step.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Next.js', 'TypeScript', 'Claude API'],
    live: 'https://air-canvas-n1q4.netlify.app/',
    code: 'https://github.com/vanshika-tripathii/AIR-CANVAS',
  },
]
