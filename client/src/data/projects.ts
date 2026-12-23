import type { LucideIcon } from "lucide-react";
import { Bot, Brain, School, Users } from "lucide-react";

export type FeaturedProject = {
  id: number;
  title: string;
  organization: string;
  role: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  link: string | null;
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: 1,
    title: "AI-Powered Census Automation",
    organization: "Uniblox (InsurTech Startup)",
    role: "Pre-MBA Product Intern",
    description:
      "Collaborated with engineers and data scientists to scope product features and analyze case data, shipping LLM fine-tuning that optimized the NLP pipeline for insurance workflow automation—reducing compute costs and improving processing efficiency.",
    tags: ["AI/ML", "Product Management", "InsurTech"],
    icon: Bot,
    link: null,
  },
  {
    id: 2,
    title: "Women Politicians Repository",
    organization: "CGAP x J.P. Morgan",
    role: "Cofounder and Head of Projects",
    description:
      "Defined product vision and executed partnership with J.P. Morgan to build a first-of-its-kind CMS platform serving as an online repository for aspiring women politicians in South Asia. Reached 10K+ users.",
    tags: ["Product Strategy", "Partnerships", "Social Impact"],
    icon: Users,
    link: "https://www.cgapsouthasia.org",
  },
  {
    id: 3,
    title: "WhatsApp Learning Bot",
    organization: "Central Square Foundation",
    role: "Project Manager",
    description:
      "Spearheaded product customization by collaborating with engineers and educators for a WhatsApp learning bot during COVID-19, maintaining learning continuity for 3M students.",
    tags: ["EdTech", "Product Customization", "Scale"],
    icon: School,
    link: null,
  },
  {
    id: 4,
    title: "AI-Based Learning Solution",
    organization: "Govt of Andhra Pradesh",
    role: "Consultant",
    description:
      "Orchestrated a pilot project with 3 tech vendors, 2 consulting firms, and 3 govt departments. Developed performance metrics and policy framework enabling scaling of AI-based personalized learning to 500 schools.",
    tags: ["AI/ML", "Government", "Education"],
    icon: Brain,
    link: null,
  },
];

export type SideProject = {
  id: number;
  title: string;
  briefDescription: string;
  techStack: string[];
  overview: string;
  challenge: string;
  solution: string;
  productInsight: string;
  overviewLabel?: string;
  challengeLabel?: string;
  solutionLabel?: string;
  productInsightLabel?: string;
  demoLink?: string;
  githubLink?: string;
  stats?: { value: string; label: string }[];
};

// Newest first. The first project is shown as the wide "Latest build" card, with its stats.
export const sideProjects: SideProject[] = [
  {
    id: 6,
    title: "Worth Applying?: Job Fit Scores on Any Posting",
    briefDescription:
      "I ran my resume against 101 job postings. Only 13 were a strong fit. I built a Chrome extension that scores any posting in about a second. It runs on a decision model, not a chatbot.",
    techStack: ["Chrome Extension (MV3)", "JavaScript", "TypeSafe Jev", "Decision Models", "Evals", "Vercel", "PostHog"],
    overviewLabel: "The Story",
    overview:
      "Recruiting for product roles meant reading a lot of job postings. Most turned out to be long shots. Finding that out took a close read, and sometimes a tailored resume. I wanted the answer up front, on LinkedIn or on a company's careers page.",
    challengeLabel: "What I Built",
    challenge:
      "Open a posting, click the icon, and a popup shows a fit score from 1 to 10 with a recommendation. A six-part scorecard shows where you match, from required qualifications to domain. It also names the main factor and, if you need it, the odds the company sponsors visas.\n\nUnder the hood is TypeSafe's Jev, a decision model. It answers typed questions with probabilities instead of writing text, so each score costs a fraction of a cent. One call asks nine questions about the same resume and job. The extension turns the answers into the score.\n\nYour resume and API key stay in your browser. I launched it on the Chrome Web Store with a short setup guide, and the code is open source.",
    solutionLabel: "How I Tested It",
    solution:
      "A score only helps if it agrees with a careful reviewer. Lenny's Jobs writes a full \"Am I a fit?\" review for one job at a time, so I used it as my benchmark. I tuned the scoring on a separate set of jobs first. Then I scored 101 new postings against my resume and compared. 93 of the 101 scores matched or landed within 1 point, and the average gap was 0.6.",
    productInsight:
      "A decision model doesn't write anything. You give it a situation and a set of typed questions, and it returns probabilities. So most of the work moved from prompting to writing good questions. Each one has to mean exactly one thing, or the probabilities blur.\n\nAsking six smaller questions next to the big one made the score explainable. You can see which part of the match pulled it down. Typed answers also made it testable: I could check every number against a benchmark instead of grading paragraphs.",
    demoLink: "https://worth-applying.vercel.app",
    githubLink: "https://github.com/akhil-neelam-ai/worth-applying",
    stats: [
      { value: "101", label: "postings tested" },
      { value: "93", label: "within 1 point of a reviewer" },
      { value: "~1 sec", label: "per score" },
    ],
  },
  {
    id: 1,
    title: "Daily Newsletter Briefing via Alexa",
    briefDescription:
      "I wasted way too much time each morning reading newsletters. Built an Alexa skill that turns them into 2-minute audio briefings I can listen to while getting ready.",
    techStack: [
      "n8n",
      "Claude AI",
      "Gmail API",
      "Airtable",
      "Alexa Skills",
      "RSS",
      "REST API",
      "Workflow Automation",
    ],
    overview:
      "I subscribe to 5+ daily newsletters. Mornings are hands-free time. I'm in the kitchen, getting ready, not sitting at a desk. \"Read later\" folders don't help because they assume you'll sit down later and actually read. I needed something that worked while I was moving. So I built the whole system around voice. Summaries are written to sound natural when spoken, kept under 30 seconds each, and delivered through an Alexa speaker already sitting on my counter.",
    challenge:
      "The real problem wasn't too many newsletters. It was the format. Reading is the wrong medium for a busy morning. Audio is perfect. But I didn't want another app to open. Alexa Flash Briefing already existed as a habit. I just needed to pipe my newsletters into it.",
    solution:
      "Once set up, the system runs with zero daily input from me. Gmail filters catch newsletters as they arrive. The HTML gets stripped to core content. Claude 3.5 Haiku generates a summary written for spoken delivery. Airtable stores everything for debugging. An RSS feed ties it all together. Every morning, I ask Alexa for my briefing and it's there. I picked Alexa Flash Briefing over a custom app because the habit of asking Alexa for a morning update already existed. No new behavior needed.",
    productInsight: "",
    demoLink:
      "https://www.linkedin.com/posts/akhilneelam_techautomation-ai-productivityhack-activity-7416624475321913362-uPJW",
    githubLink: "https://github.com/akhil-neelam-ai/alexa-newsletter-briefing",
  },
  {
    id: 2,
    title: "CalEvents Discovery",
    briefDescription:
      "Berkeley has hundreds of events every week, scattered across 30+ department websites. I built an AI search tool that finds them in one place.",
    techStack: [
      "React 19",
      "Tailwind CSS",
      "Gemini 2.0 Flash",
      "Google Search Grounding",
      "JSON Schema",
      "Natural Language Filtering",
    ],
    overview:
      "I asked classmates how they find campus events. The answer was always the same: they check 10 bookmarks, miss half the stuff, and hear about the rest through word of mouth. The events exist. They're just spread across dozens of department websites that all look different and update on different schedules.",
    challenge:
      "The obvious approach was to scrape every department site. But scrapers break every time someone redesigns a page. I went a different direction: use AI to search the web in real time. Gemini 2.0 Flash with Google Search grounding queries UC Berkeley domains on demand. The web is the database. When a department changes their site, nothing breaks on my end.",
    solution:
      "Gemini searches the web and returns raw snippets. I transform those into a typed JSON schema so the UI gets consistent data regardless of where it came from. Users can filter by discipline or time frame. Every result links back to the original page. I picked real-time AI search over a traditional database because event pages change weekly. Zero maintenance beats fast queries for this use case.",
    productInsight:
      "I talked to 15 classmates before writing a single line of code. The pattern was clear: everyone knew events existed, nobody knew where to find them. The real competitor wasn't another app. It was word of mouth. If I couldn't beat hearing about it from a friend, the tool was dead. Speed and zero friction were the only things that mattered.",
    demoLink: "https://calevents-discovery.vercel.app/",
    githubLink: "https://github.com/akhil-neelam-ai/Cal-Events-Discovery",
  },
  {
    id: 3,
    title: "MirrorMe: AI Virtual Try-On Chrome Extension",
    briefDescription:
      "Buying clothes online is a gamble without trying them on. I built a Chrome extension that shows how clothes look on you, right on the product page.",
    techStack: [
      "Chrome Extension API",
      "Next.js",
      "Replicate",
      "NanoBanana AI",
      "React",
      "Tailwind CSS",
    ],
    overview:
      "Virtual try-on already exists. The problem is that every tool makes you leave the shopping site, upload a photo somewhere else, and find the same product again. That's too many steps. I put the try-on directly on the product page. You're on Amazon looking at a shirt. You click one button. You see it on you. You're still on the same page, still in buying mode.",
    challenge:
      "People buy multiple sizes \"just in case\" or skip the purchase entirely because they can't tell how something will look. The try-on tools that exist today pull you out of the shopping flow. By the time you've uploaded a photo, found the product again, and waited for a result, the moment is gone.",
    solution:
      "I built it as a Chrome extension so it works on sites people already shop on. Amazon, Myntra, wherever. The extension detects product images and handles the UI. A separate Next.js app at mirror-me.app runs the AI processing. This split avoids Content Security Policy issues and keeps the extension lightweight.\n\nThe flow is short: extension spots the product image, you click to try on, a clean interface opens with the product pre-loaded, NanoBanana AI generates the visualization, result shows up in seconds. You're still next to the buy button.",
    productInsight: "",
    demoLink:
      "https://www.linkedin.com/posts/akhilneelam_ai-sideproject-buildinpublic-activity-7419082563580739584-coS3?utm_source=share&utm_medium=member_desktop&rcm=ACoAABBO9jYBzpbFmyeJuaql55xs2TnXfE7QS58",
  },
  {
    id: 4,
    title: "starred: Google Takeout Data Visualization",
    briefDescription:
      "1,248 starred places on Google Maps. Exported the raw data. Built a WebGL globe. Every dot is somewhere I've been.",
    techStack: ["React 19", "Three.js", "TypeScript", "WebGL", "Google Takeout", "Vite"],
    overviewLabel: "The Story",
    overview:
      "I had 1,248 stars on Google Maps across 16 countries. That data was just sitting in Google's servers doing nothing. So I exported it through Google Takeout. Got a raw JSON dump of coordinates, names, and countries. Cleaned out the noise. What was left: 825 places across 16 countries, 21 Indian states, 35 airports.",
    challengeLabel: "What I Built",
    challenge:
      "I mapped every coordinate onto a Three.js globe. Color-coded each dot by country. Connected nearby dots with lines to create a constellation effect. You can drag to rotate, pinch to zoom, click a dot and the camera flies there. There's search, category filters, and a data feed on the left that syncs with the globe. Hover a row and the dot lights up. Hover a dot and the row scrolls into view. The whole thing runs as a pipeline: Google Takeout to a cleaning script to a WebGL point cloud. Three.js is lazy-loaded so the initial bundle is 65KB.",
    solutionLabel: "Red Teaming My Own Data",
    solution:
      "Before shipping, I went through the entire dataset looking for privacy risks. The raw export had my home addresses, medical visits, banks, daily grocery stores. All with GPS precision accurate to 0.1 meters. I built a cleaning script that strips sensitive categories, removes residential addresses, and keeps only places worth sharing publicly. The data gets inlined into the JS bundle so there's no public JSON endpoint to scrape. It only loads after user interaction. I also ran a Vercel design guidelines audit and a SquirrelScan security audit. Fixed accessibility issues, added CSP headers, and cleaned up focus states.",
    productInsight:
      "The interesting tradeoff was privacy vs. richness. The raw data was fascinating. Every doctor visit, every late-night grocery run, every place I stayed while traveling. But sharing that would be reckless. I had to decide what was interesting enough to show without revealing things I'd regret. That tension between \"cool data\" and \"safe data\" shaped every design decision.",
    demoLink: "https://starred.akhilneelam.com",
    githubLink: "https://github.com/akhil-neelam-ai/starred",
  },
  {
    id: 5,
    title: "Write Like a Human",
    briefDescription:
      "AI writing sounds like AI. I built a skill you drop into any LLM that bans 50+ overused words, catches structural tells, and calibrates to your personal voice.",
    techStack: ["Claude API", "Prompt Engineering", "Anthropic SDK", "Python", "Markdown"],
    overview:
      "I kept getting AI outputs stuffed with \"delve,\" \"tapestry,\" and \"not just X but Y.\" Research showed these words surged 500-6,700% in academic papers after ChatGPT launched. Readers can spot them. Recruiters can spot them. I wanted a single file I could drop into any AI tool that would fix the problem at the source, not after the fact.",
    challenge:
      "Banning words is easy. Making AI actually sound like a specific person is hard. A generic \"write simply\" instruction produces generic simple writing. I needed the skill to learn individual voice patterns, so two different users would get two different outputs from the same prompt.",
    solution:
      "The skill has four parts. A banned word list backed by a 950,000-paper study. Structural rules that catch em dash overuse, rule-of-three filler, positivity bias, and 10 other AI tells. A 13-point self-check the AI runs before returning any writing. And a voice calibration system: you feed it 3-5 samples of your own writing, it builds a profile of your sentence structure, openers, word choices, and register range. After that, the AI writes like you.\n\nI tested it across Claude Haiku, Sonnet, and Opus. Zero banned words in the output across all models. Works with Claude, ChatGPT, Gemini, Manus, or anything that takes a system prompt.",
    productInsight:
      "Early versions just had the banned word list. The output was cleaner but still felt generic. That's when I realized the real problem wasn't bad words. It was the absence of a specific voice. Two people using the same skill should get different outputs. The calibration feature changed the product from \"less AI-sounding\" to \"sounds like you.\" That shift is what made it worth open-sourcing.",
    githubLink: "https://github.com/akhil-neelam-ai/write-like-a-human",
  },
];
