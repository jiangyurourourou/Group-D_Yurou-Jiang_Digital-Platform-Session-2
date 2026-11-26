// Add a new tab by adding an object to `sessions`. Each tab can hold one or more games.
export type Question = {
  question: string;
  options: string[];
  answer: number; // index of the correct option
  explanation: string;
};

export type Game = {
  title: string;
  kind?: "matching" | "ordering";
  pairs?: { role: string; job: string }[];
  steps?: string[];
  explanation?: string;
  shuffle?: boolean; // shuffle answer options each play
  questions: Question[];
};

export type Speaker = {
  name: string;
  role: string;
  initials: string; // shown in the round avatar, e.g. "CL"
  accent?: "linkedin"; // colour accent for the speaker card
};

export type InfoSection = {
  title: string;
  items: string[];
};

export type Session = {
  id: string;
  date: string; // e.g. "9 Oct"
  event: string; // e.g. "Vibe Coding · ESSEC x LaunchLab"
  title: string; // session title shown on the tab's page
  tabLabel?: string; // short label for the tab bar; defaults to "date · title"
  speakers: string[];
  speaker?: Speaker; // rendered as a speaker card with an initials avatar
  subtitle?: string;
  intro?: string;
  takeawayCards?: boolean;
  takeaways: string[];
  sections?: InfoSection[]; // extra content cards, e.g. "About LinkedIn"
  callout?: { title: string; text: string }; // one highlighted card
  note?: string; // small note at the bottom of the tab
  games: Game[]; // empty list => "Game coming soon" placeholder
};

// Helper: correct answer first, wrong ones after (options get shuffled when played).
const mc = (question: string, correct: string, wrong: string[], explanation: string): Question => ({
  question,
  options: [correct, ...wrong],
  answer: 0,
  explanation,
});

const tf = (question: string, isTrue: boolean, explanation: string): Question => ({
  question,
  options: ["True", "False"],
  answer: isTrue ? 0 : 1,
  explanation,
});

const files = ["index.html", "styles.css", "script.js"];
const which = (question: string, file: string, explanation: string): Question => ({
  question,
  options: files,
  answer: files.indexOf(file),
  explanation,
});

const EVENT = "Vibe Coding · ESSEC x LaunchLab";

export const sessions: Session[] = [
  {
    id: "vibe-1-yibo",
    date: "9 Oct",
    event: EVENT,
    title: "Part 1 · Yibo – Design & Build with Claude",
    speakers: ["Yibo"],
    takeaways: [
      "Claude Design lets you describe the look of your site — no code needed.",
      "Hand the design to Claude Code to build it, then deploy.",
      "Great prompts name a role, goal, audience, pages, features and style.",
    ],
    games: [
      {
        title: "Quick quiz",
        shuffle: true,
        questions: [
          mc("What does Claude Design do?", "Lets you design the look of your site by describing it, no code", ["Hosts your website online", "Stores your users' passwords", "Checks your code for typos"], "Claude Design turns your description into a visual design, without writing code."),
          mc("How do you send a design to Claude Code?", "Share menu → \"Handoff to Claude Code…\"", ["Email it to yourself", "Take a screenshot and upload it", "Copy the URL into GitHub"], "The Share menu has a built-in \"Handoff to Claude Code…\" option."),
          mc("What is Claude Code?", "An agentic coding tool that reads your whole project, runs commands and fixes errors", ["A drawing app for logos", "A website hosting service", "A chat app for teams"], "Claude Code works across your whole project: reading files, running commands and fixing errors."),
          mc("Which is the better prompt?", "One with a role, goal, audience, pages, features and style", ["\"Create a website for my course\""], "More detail gives the AI a clear picture, so the first result is much closer to what you want."),
          mc("Put the workflow in order", "Design → Build → Deploy", ["Build → Deploy → Design", "Deploy → Design → Build", "Design → Deploy → Build"], "First decide the look, then build it, then put it online."),
          mc("Name one site you can use to launch your website", "tiiny.host", ["Google Docs", "Spotify", "Canva Slides"], "tiiny.host puts your site online quickly (you can also preview it locally on localhost)."),
        ],
      },
    ],
  },
  {
    id: "vibe-2-nirvan",
    date: "9 Oct",
    event: EVENT,
    title: "Part 2 · Nirvan – GitHub & Vercel",
    speakers: ["Nirvan"],
    takeaways: [
      "GitHub stores your code and tracks changes; Vercel turns it into a live site.",
      "Commit saves locally, push sends to GitHub, pull requests ask for review.",
      "HTML is content, CSS is style, JavaScript is behaviour.",
    ],
    games: [
      {
        title: "Match the term",
        shuffle: true,
        questions: [
          mc("Fork", "Your own copy of someone else's repo on your GitHub account", ["Copy a repo from GitHub onto your computer", "Send your commits up to GitHub", "Combine an approved pull request into the main project"], "A fork lives on your GitHub account, so you can change it freely."),
          mc("Clone", "Copy a repo from GitHub onto your computer", ["Your own copy of someone else's repo on your GitHub account", "Propose changes and ask for review", "Send your commits up to GitHub"], "Cloning downloads the project so you can work on it locally."),
          mc("Commit", "Save a snapshot of your changes with a note (local only)", ["Send your commits up to GitHub", "Combine an approved pull request into the main project", "Copy a repo from GitHub onto your computer"], "A commit is a saved checkpoint on your computer — it isn't on GitHub yet."),
          mc("Push", "Send your commits up to GitHub", ["Save a snapshot of your changes with a note (local only)", "Propose changes and ask for review", "Your own copy of someone else's repo on your GitHub account"], "Pushing uploads your local commits to GitHub."),
          mc("Pull Request", "Propose changes and ask for review", ["Send your commits up to GitHub", "Combine an approved pull request into the main project", "Copy a repo from GitHub onto your computer"], "A pull request lets teammates review your changes before they join the project."),
          mc("Merge", "Combine an approved pull request into the main project", ["Propose changes and ask for review", "Save a snapshot of your changes with a note (local only)", "Your own copy of someone else's repo on your GitHub account"], "Merging brings the approved changes into the main project."),
        ],
      },
      {
        title: "Which file?",
        questions: [
          which("Change the text on the main button", "index.html", "Text and page content live in the HTML file."),
          which("Make the button orange", "styles.css", "Colours and looks live in the CSS file."),
          which("Make the button do something when clicked", "script.js", "Actions and behaviour live in the JavaScript file."),
        ],
      },
      {
        title: "True or false",
        questions: [
          tf("GitHub stores code but is not a website by itself", true, "GitHub holds your code; a host like Vercel turns it into a live site."),
          tf("Vercel updates your live site every time you push", true, "Vercel watches your GitHub repo and redeploys on every push."),
          tf("A push needs teammates to approve it first", false, "Pushing doesn't need approval — that's what a pull request is for."),
          tf("With Lovable you connect GitHub in Settings and it syncs automatically", true, "Once connected in Settings, Lovable keeps your GitHub repo in sync."),
        ],
      },
    ],
  },
  {
    id: "vibe-3-rishabh",
    date: "9 Oct",
    event: EVENT,
    title: "Part 3 · Rishabh – Logins & Supabase",
    speakers: ["Rishabh"],
    takeaways: [
      "A basic site can't remember users or show live data on its own.",
      "Logging in is an API call that gives your browser a temporary token.",
      "Supabase adds login and a database, and connects to GitHub, Vercel and Lovable.",
    ],
    games: [
      {
        title: "Sort and quiz",
        shuffle: true,
        questions: [
          mc("Which two things can a basic site NOT do?", "Remember users, and show live data like the weather", ["Show text and pictures", "Have buttons and links", "Change colours with CSS"], "Without a backend, a site can't store who you are or fetch live data."),
          mc("What happens when you sign up?", "A new row is added to the user table with your email and a scrambled password", ["Your password is emailed to everyone", "The website is rebuilt", "Nothing is saved"], "Sign-up stores your email and a scrambled (hashed) password in the user table."),
          mc("What happens when you log in?", "The site checks your email and password, then gives your browser a token", ["The site creates a new account", "Your password is shown on screen", "The site restarts"], "After checking your details, the site hands your browser a token to prove who you are."),
          mc("What is a token?", "A temporary \"this is me\" sticker your browser shows on every request; it expires", ["Your password in plain text", "A coin you pay with", "A permanent copy of your account"], "Tokens prove who you are for a while, then expire for safety."),
          mc("What happens when you log out?", "The token is thrown away", ["Your account is deleted", "Your password changes", "The website closes"], "Without the token, the site no longer knows it's you."),
          mc("Logging in is really…", "An API call (a request to another computer)", ["A file saved on your desktop", "A change to the CSS", "A GitHub commit"], "Your browser sends your details to a server and waits for its reply."),
          mc("Which tool adds login and a database, and connects to GitHub, Vercel and Lovable?", "Supabase", ["Canva", "tiiny.host", "Google Slides"], "Supabase provides login and a database and plugs into those tools."),
        ],
      },
    ],
  },
  {
    id: "marketing-30-oct",
    date: "30 Oct",
    event: "Guest Speaker Session",
    title: "Building an AI Marketing Team",
    speakers: ["Nick Goh – CEO, INSPIRO Consulting; CMO, Yellow Pages Singapore"],
    subtitle: "A lite agentic workflow with Claude",
    intro: "Nick built a 6-role AI marketing team in Claude, each role saved as a reusable skill, and ran a (fictional, for teaching) Louis Vuitton 'Terra' handbag launch from email brief to finished Instagram post.",
    takeawayCards: true,
    takeaways: [
      "AI is reshaping agencies and jobs, so marketers should learn to direct AI teams",
      "Split the work into roles: a planning team and a production team",
      "Each role is a Claude skill with clear inputs and outputs, chained in a handoff",
      "A human approves the strategy before production starts",
      'Automate the start: a scheduled task reads the "Marketing Brief" email every day',
      "Guardrails matter: no unverified claims, no faking a real person's likeness",
      "Let AI score the creative, then improve the idea, not just the polish",
    ],
    games: [
      {
        title: "Game A – Who does what?", kind: "matching", questions: [],
        pairs: [
          { role: "Brief Writer", job: "Drafts the brief: goal, audience, budget, timing" },
          { role: "Brief Validator", job: "Critiques the brief in a fresh chat and gives a verdict and top fixes" },
          { role: "Strategist", job: "Turns the validated brief into the Big Idea one-pager" },
          { role: "Designer / Art Director", job: "Creates the key visuals, e.g. with Higgsfield" },
          { role: "Copywriter", job: "Builds the messaging hierarchy and adapts copy per channel" },
          { role: "Reviewer", job: "Checks the work against brand voice and the brief, then signs off" },
        ],
      },
      {
        title: "Game B – Put the handoff chain in order", kind: "ordering", questions: [],
        steps: [
          "Brief Writer drafts the brief",
          "Brief Validator checks it with fresh eyes",
          "Strategist shapes the Big Idea",
          "You approve it and save it to the knowledge base",
          "Designer + Copywriter make the key visuals and channel messaging",
          "Reviewer checks brand voice",
        ],
        explanation: "The human sits in the middle on purpose, so nothing gets produced before the strategy is approved.",
      },
      {
        title: "Game C – Quick quiz", shuffle: true,
        questions: [
          mc("Why does the Brief Validator work in a new chat?", "So it judges the brief with fresh eyes, not biased by how it was written", ["To avoid saving the brief", "To skip the strategy stage", "To make the visuals automatically"], "A fresh chat avoids bias from the conversation that created the brief."),
          mc("How did the workflow start without anyone typing a prompt?", 'A scheduled task ran every day, found the email labelled "Marketing Brief" and ran the Brief Builder skill', ["The Designer opened Instagram", "A new prompt was typed every morning", "The Reviewer started it after sign-off"], "The daily scheduled task read the labelled email and started Brief Builder."),
          mc('What is a "skill" in Claude?', "A saved set of instructions for one job, reused every time (like Brief Builder or KV Concept Builder)", ["A one-time chat message", "A marketing team's budget", "A finished Instagram post"], "A skill packages reusable instructions for a specific job."),
          mc("Facts the AI could not verify were marked as…", '"[to confirm]" placeholders, instead of being invented', ["Confirmed facts", "Deleted without notice", "Celebrity quotes"], 'Unverified facts stay as "[to confirm]" until someone checks them.'),
          mc("Asked to put a real celebrity ambassador's face into the ad, Claude…", "Declined, because it could imply an endorsement she never gave, and suggested a fictional model instead", ["Invented an endorsement quote", "Used her face without checking", "Removed all brand guardrails"], "A fictional model avoids suggesting an unapproved real-person endorsement."),
          mc("The Big Idea line used in the final post was…", '"Nothing to explain."', ['"Luxury for everyone."', '"Made for tomorrow."', '"A world of possibilities."'], 'The final post used the Big Idea line "Nothing to explain."'),
          mc("Which tools made the key visuals and video?", "ChatGPT for images and Higgsfield / Cinema Studio for video", ["GitHub for images and Vercel for video", "Claude alone for both", "Google Docs for images and email for video"], "ChatGPT made images; Higgsfield / Cinema Studio made video."),
          mc("The Creative Review skill scored the work as if judged by…", "Top agencies: BBH, Ogilvy and McCann", ["Only the client's friends", "Instagram follower counts", "A random audience poll"], "The review used the standards of BBH, Ogilvy and McCann."),
          mc("Which scored higher: the 3-frame Instagram Story or the single feed post?", "The Story (about 5.7/10 vs 4.3/10), because it tells the idea in a sequence", ["The feed post (about 5.7/10 vs 4.3/10)", "Both scored 10/10", "Both scored exactly the same"], "The Story's sequence communicated the idea better: about 5.7/10 versus 4.3/10."),
          mc('What lesson did the higher-scoring "hand on the clasp" visual teach?', "A stronger, more surprising idea beats a prettier but generic image", ["Polish matters more than the idea", "Always use a celebrity face", "More images always mean better work"], "Improve the concept, not just the surface polish."),
        ],
      },
    ],
  },
  {
    id: "linkedin-13-nov",
    date: "13 Nov",
    event: "Guest Speaker Session",
    title: "LinkedIn in the Era of LLM: from SEO to GEO",
    tabLabel: "13 Nov · LinkedIn: from SEO to GEO",
    speakers: ["Cindy Leong"],
    speaker: {
      name: "Cindy Leong",
      role: "Head of Scaled Agency Development, APAC, LinkedIn",
      initials: "CL",
      accent: "linkedin",
    },
    takeaways: ["Coming soon – slides not yet released"],
    takeawayCards: true,
    sections: [
      {
        title: "About LinkedIn",
        items: [
          "Connects the world's professionals to make them more productive and successful",
          "More than 1 billion members, including executives from every Fortune 500 company",
          "Revenue from Talent Solutions, Marketing Solutions, Sales Solutions and Premium Subscriptions",
          "Headquartered in Silicon Valley, with offices across the globe",
        ],
      },
      {
        title: "Cindy's role at LinkedIn",
        items: [
          "Leads the Scaled Agency Team in APAC, empowering independent agencies",
          "Develops and implements strategies to build agencies' capabilities and knowledge",
          "Drives value for clients on LinkedIn through tailored support for their agencies",
        ],
      },
    ],
    callout: {
      title: "What is GEO?",
      text: "SEO helps you rank in search engines. GEO (Generative Engine Optimization) helps your brand show up in answers from AI tools like ChatGPT, Claude and Gemini.",
    },
    games: [],
  },
  {
    id: "vitaliy-cape",
    date: "20 Nov",
    event: "Guest Speaker Session",
    title: "Stop Winning Crowded Races: Entrepreneurship & Southeast Asia",
    tabLabel: "20 Nov · Stop Winning Crowded Races",
    speakers: ["Vitaliy Nechaev"],
    speaker: { name: "Vitaliy Nechaev", role: "Cape.io", initials: "VN" },
    intro: "Vitaliy shared lessons from building and exiting companies, the focused approach he now follows at Cape.io, and why Kuala Lumpur and Johor Bahru are promising cities in Southeast Asia for young people.",
    takeawayCards: true,
    takeaways: [
      "\u201cStop trying to win crowded races\u201d: his most costly mistakes came from crowded markets, his successes from quieter, underserved areas",
      "In saturated markets it is hard to stand out and grow; overlooked niches give you an edge",
      "The same works for careers: look for less obvious paths where you add distinctive value",
      "Cape.io's 3 principles: focus on one specific business need, prove it with real measurable results, and work with an award-winning team that can deliver",
      "Kuala Lumpur (ranked 1st): the natural second market after Singapore, well connected to the region and much cheaper",
      "Johor Bahru (ranked 2nd): right next to Singapore, so you can live there at lower cost and commute daily to work in Singapore",
    ],
    note: "Draft \u2013 to be checked against the slides.",
    games: [
      {
        title: "Game A \u2013 Crowded race or quiet opportunity?",
        questions: [
      { question: 'Opening another bubble-tea shop on a street that already has five', options: ["Crowded race", "Quiet opportunity"], answer: 0, explanation: 'Five shops already fight for the same customers — a crowded race that is hard to win.' },
      { question: 'Building a booking tool for a small industry nobody serves well yet', options: ["Crowded race", "Quiet opportunity"], answer: 1, explanation: 'An underserved niche means little competition — exactly the quiet race worth winning.' },
      { question: 'Applying for the same famous graduate scheme as everyone in your class', options: ["Crowded race", "Quiet opportunity"], answer: 0, explanation: 'Everyone is chasing the same spot, so it is hard to stand out — a crowded race.' },
      { question: 'Becoming the go-to marketing person for a niche B2B sector', options: ["Crowded race", "Quiet opportunity"], answer: 1, explanation: 'Few people specialise there, so you add distinctive value instead of joining a crowded race.' },
      { question: 'Launching yet another general food-delivery app', options: ["Crowded race", "Quiet opportunity"], answer: 0, explanation: 'The market is saturated with big players — a classic crowded race.' },
      { question: 'Being one of the first to build a career in a fast-growing second city like Kuala Lumpur', options: ["Crowded race", "Quiet opportunity"], answer: 1, explanation: 'Getting in early where others are not looking yet is a quiet opportunity, not a crowded race.' },
        ],
      },
      {
        title: "Game B \u2013 Quick quiz", shuffle: true,
        questions: [
          mc("Where did many of the speaker's most expensive mistakes come from?", "Competing in markets where everyone else was already competing", ["Moving into underserved niches too early", "Hiring an award-winning team", "Measuring results too carefully"], "His costliest mistakes came from crowded races; his wins came from quieter markets."),
          mc("Why can an overlooked niche beat a crowded market?", "There is less competition, so it is easier to stand out and grow", ["Niches always have bigger budgets", "Crowded markets have no customers", "Niches need no proof of results"], "Fewer competitors means it is easier to be noticed and grow."),
          mc("Which is NOT one of Cape.io's three principles?", "Offer as many different services as possible", ["Focus on one specific business need", "Prove it with real, measurable results", "Work with an award-winning team that can deliver"], "Cape.io does the opposite: it focuses on one specific business need."),
          mc("\u201cProve it with real, measurable results\u201d means\u2026", "Show clients numbers that changed, not just promises", ["Promise big results in the pitch", "Win as many awards as possible", "Offer the lowest price"], "Measurable proof means showing what actually changed for the client."),
          mc("Which city did he rank 1st as the next market after Singapore?", "Kuala Lumpur", ["Johor Bahru", "Bangkok", "Jakarta"], "Kuala Lumpur was ranked 1st; Johor Bahru came 2nd."),
          mc("Why is Kuala Lumpur attractive?", "Well connected to Singapore and the region, and much cheaper", ["It has no competition at all", "It is more expensive but more prestigious", "You can walk to Singapore from there"], "Strong regional links plus much lower costs make it the natural second market."),
          mc("What makes Johor Bahru special?", "You can live there at lower cost and commute daily to work in Singapore", ["It is the capital of Malaysia", "It is the biggest city in Southeast Asia", "It has the highest salaries in the region"], "Right next to Singapore: lower living costs with a daily commute."),
          mc("How can you apply his idea to your own career?", "Look for a less obvious path where you can create distinctive value", ["Apply to the same roles as everyone else", "Avoid any specialisation", "Pick whatever job is most popular"], "Stop winning crowded races \u2014 find a path where you stand out."),
        ],
      },
    ],
  },
];
