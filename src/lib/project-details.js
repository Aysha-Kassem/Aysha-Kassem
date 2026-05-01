import { slugify } from "./slugify";

const projectDetails = {
  "real-time-collaborative-code-editor": {
    summary: "Live coding for shared sessions.",
    category: "Real-Time Collaboration",
    intro:
      "A browser-based collaborative editor built for pair programming, guided coding sessions, and remote technical interviews.",
    quickFacts: [
      { label: "Role", value: "Full-stack developer" },
      { label: "Editor", value: "Monaco in the browser" },
      { label: "Realtime", value: "Socket.IO + OT" },
      { label: "Calls", value: "WebRTC audio/video" },
    ],
    metrics: [
      { label: "Collaboration", value: "Multi-user live editing" },
      { label: "Access", value: "Private rooms + approvals" },
      { label: "Communication", value: "Integrated audio/video" },
    ],
    timeline: [
      { phase: "Planning", detail: "Defined the collaboration flow, room access model, and main editing scenarios." },
      { phase: "Core Editor", detail: "Integrated Monaco Editor and established the synchronized editing foundation." },
      { phase: "Realtime Layer", detail: "Added Socket.IO rooms, presence events, cursor syncing, and signaling." },
      { phase: "Communication", detail: "Connected WebRTC audio/video on top of the shared coding session." },
      { phase: "Deployment", detail: "Published the production app with PM2, Nginx, HTTPS, and Oracle Cloud." },
    ],
    overview: [
      "The project was designed to make remote coding feel closer to sitting beside another developer. Instead of treating collaboration as simple text syncing, the experience combines live editing, room-based access control, remote cursor awareness, and communication tools in a single workflow.",
      "Users can create private rooms, approve or reject access requests, and work together on the same codebase with synchronized updates. The goal was to support both structured collaboration, such as mentoring and interview practice, and spontaneous shared problem-solving sessions.",
    ],
    problem: [
      "Most browser-based collaboration tools either focus on communication without a strong editing experience, or focus on editing while leaving access control and session coordination as an afterthought.",
      "I wanted to build a space where users could share code in real time, manage who joins a room, and communicate without constantly switching between multiple apps and tabs.",
    ],
    highlights: [
      "Private coding rooms with admin-controlled access requests",
      "Real-time multi-user code synchronization",
      "Remote cursor presence for shared awareness",
      "Multi-language editing with Monaco Editor",
      "Folder upload support for working with project files",
      "Integrated peer-to-peer audio and video using WebRTC",
    ],
    workflow: [
      "A user creates a private room and becomes the room admin.",
      "Other users request access before joining the shared coding session.",
      "Once approved, participants receive the current editor state and begin sending incremental changes over Socket.IO.",
      "Cursor positions, presence events, and signaling data are broadcast separately to keep the collaboration experience responsive and organized.",
      "For voice and video, peers establish direct WebRTC connections after exchanging signaling messages through the server.",
    ],
    architecture: [
      "The client application handles room UI, editor rendering, presence indicators, and local edit buffering.",
      "The real-time layer uses Socket.IO rooms to scope document events, access requests, and user-presence updates.",
      "The synchronization logic applies a lightweight Operational Transform strategy so incoming edits can be merged safely even when multiple users type at nearly the same time.",
      "The communication layer uses WebRTC for peer-to-peer media streams while relying on Socket.IO only for signaling.",
    ],
    technicalFocus: [
      "Implemented a lightweight Operational Transform strategy to keep concurrent edits consistent across connected users.",
      "Used Socket.IO for low-latency event delivery, room coordination, presence updates, and WebRTC signaling.",
      "Embedded Monaco Editor to provide a familiar IDE-like editing experience directly in the browser.",
      "Deployed the application in production using PM2, Nginx, HTTPS, and Oracle Cloud infrastructure.",
    ],
    challenges: [
      "Handling simultaneous edits from multiple users without introducing broken cursor positions or inconsistent document state.",
      "Balancing collaboration features with a clean, responsive browser editing experience.",
      "Coordinating real-time editor events and peer connection signaling within the same application flow.",
    ],
    deployment: [
      "The app was deployed to Oracle Cloud with Nginx acting as the reverse proxy and HTTPS termination layer.",
      "PM2 was used to run and manage the Node.js process in production.",
      "Let's Encrypt certificates were configured to secure both the application and the signaling workflow over HTTPS.",
    ],
    outcomes: [
      "The final result is a portfolio project that demonstrates real-time systems thinking, practical collaboration UX, and production deployment knowledge in one product.",
      "It also reflects a strong engineering focus on concurrency handling, event-driven architecture, and creating interactive browser experiences beyond standard CRUD interfaces.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Socket.IO",
      "WebRTC",
      "Monaco Editor",
      "Node.js",
      "PM2",
      "Nginx",
      "Oracle Cloud",
      "Let's Encrypt",
    ],
  },
  "fresh-cart": {
    summary: "Modern storefront with smooth browsing.",
    category: "E-Commerce Frontend",
    intro:
      "A polished e-commerce frontend focused on product discovery, clean navigation, and a responsive shopping experience.",
    quickFacts: [
      { label: "Role", value: "Frontend developer" },
      { label: "Type", value: "E-commerce UI" },
      { label: "Framework", value: "Next.js" },
      { label: "Styling", value: "Tailwind CSS" },
    ],
    metrics: [
      { label: "Focus", value: "Product browsing clarity" },
      { label: "Layout", value: "Responsive storefront" },
      { label: "Code Style", value: "Reusable components" },
    ],
    timeline: [
      { phase: "Design Direction", detail: "Outlined the storefront structure and core shopping sections." },
      { phase: "Component Build", detail: "Created reusable cards, navigation blocks, and product layouts." },
      { phase: "Responsive Pass", detail: "Adjusted spacing, grids, and hierarchy for different screen sizes." },
      { phase: "Launch", detail: "Published the frontend demo as a live portfolio-ready shopping interface." },
    ],
    overview: [
      "Fresh Cart was built as a modern shopping interface with an emphasis on clarity, speed, and component reuse. The goal was to create a storefront that feels lightweight while still covering the common flows users expect when browsing products online.",
      "The project highlights my ability to structure a frontend around reusable sections, route-driven pages, and responsive layouts that adapt cleanly across desktop and mobile screens.",
    ],
    problem: [
      "E-commerce interfaces can quickly become visually crowded, especially when they try to surface categories, product cards, and navigation at the same time.",
      "This project focused on presenting products and movement through the site in a cleaner, more maintainable way without sacrificing usability.",
    ],
    highlights: [
      "Responsive product listing layouts",
      "Reusable UI components for cards, sections, and navigation",
      "Clear client-side routing between shopping views",
      "Consistent spacing and visual hierarchy across screens",
      "Modern storefront styling with lightweight interactions",
    ],
    workflow: [
      "Users land on a structured shopping homepage with featured content and clear navigation paths.",
      "They can browse product collections, move between views through routing, and scan product cards quickly across device sizes.",
      "The layout stays consistent as content density changes, helping the experience remain readable and predictable.",
    ],
    architecture: [
      "Next.js was used to organize pages and route transitions cleanly.",
      "TypeScript improved consistency while building reusable UI pieces and props-based components.",
      "Tailwind CSS accelerated layout work and made it easier to maintain a consistent design language across sections.",
    ],
    technicalFocus: [
      "Built reusable shopping UI sections rather than one-off page markup.",
      "Focused on responsive composition and layout stability across screen sizes.",
      "Used typed frontend code to keep component behavior predictable and easier to maintain.",
    ],
    challenges: [
      "Balancing visual richness with readability inside product-heavy layouts.",
      "Keeping the UI consistent while reusing components across multiple shopping views.",
      "Maintaining responsive behavior without overcomplicating the component structure.",
    ],
    deployment: [
      "The project was deployed as a live frontend demo for quick public access and portfolio presentation.",
    ],
    outcomes: [
      "Fresh Cart demonstrates strong frontend fundamentals in layout design, reusable components, and responsive commerce UI implementation.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  "exclusive-shopping": {
    summary: "Reusable shopping UI with clean interactions.",
    category: "Frontend UI Project",
    intro:
      "A shopping interface built around reusable components, interactive behavior, and a consistent modern visual structure.",
    quickFacts: [
      { label: "Role", value: "Frontend developer" },
      { label: "Focus", value: "Reusable UI" },
      { label: "Framework", value: "ReactJS" },
      { label: "Styling", value: "Tailwind CSS" },
    ],
    metrics: [
      { label: "Approach", value: "Component-driven UI" },
      { label: "Interaction", value: "Dynamic shopping behaviors" },
      { label: "Goal", value: "Cleaner maintainability" },
    ],
    timeline: [
      { phase: "UI Planning", detail: "Mapped repeated shopping patterns into reusable interface sections." },
      { phase: "Implementation", detail: "Built the React component structure and interactive shopping views." },
      { phase: "Refinement", detail: "Improved consistency, spacing, and responsiveness across the layout." },
      { phase: "Publishing", detail: "Deployed the project as a public demo for portfolio review." },
    ],
    overview: [
      "Exclusive Shopping was developed to practice building a more maintainable frontend by leaning into component reuse instead of page-by-page duplication.",
      "The project centers on clean UI composition and user-facing interactions that make the shopping flow feel polished while keeping the codebase straightforward.",
    ],
    problem: [
      "Shopping interfaces often repeat the same patterns across banners, cards, lists, and actions, which can make the code harder to maintain when each section is built separately.",
      "This project focused on turning those repeated patterns into reusable components with a cohesive visual style.",
    ],
    highlights: [
      "Reusable shopping interface components",
      "Dynamic user interactions across browsing views",
      "Consistent styling and spacing system",
      "Responsive layout behavior for different screen sizes",
      "Cleaner component-driven frontend structure",
    ],
    workflow: [
      "Users move through the shopping interface using repeated visual patterns that make actions feel familiar.",
      "Components such as cards and content sections are reused to keep the browsing experience consistent from one part of the UI to another.",
    ],
    architecture: [
      "ReactJS powers the component structure and interaction model.",
      "Tailwind CSS supports fast styling iteration while preserving consistency across reusable UI blocks.",
    ],
    technicalFocus: [
      "Strengthened component reuse patterns within a practical shopping interface.",
      "Focused on user interaction quality and visual consistency rather than only static page construction.",
      "Used utility-first styling to keep implementation efficient and maintainable.",
    ],
    challenges: [
      "Avoiding repetitive markup while still giving each section a clear visual role.",
      "Keeping interactions smooth without making the UI feel busy.",
      "Preserving a cohesive design language across reusable components.",
    ],
    deployment: [
      "The project was deployed as a live frontend demo to showcase the interface and interaction flow.",
    ],
    outcomes: [
      "Exclusive Shopping highlights a practical approach to reusable frontend architecture and clean visual implementation.",
    ],
    stack: ["ReactJS", "Tailwind CSS"],
  },
  "social-app": {
    summary: "Responsive social feed with polished UI.",
    category: "Social Interface",
    intro:
      "A social-media-style frontend focused on responsive layout, clean visual hierarchy, and smoother browsing performance.",
    quickFacts: [
      { label: "Role", value: "Frontend developer" },
      { label: "Type", value: "Social UI" },
      { label: "Framework", value: "ReactJS" },
      { label: "Build Tool", value: "Vite" },
    ],
    metrics: [
      { label: "Pattern", value: "Feed-based browsing" },
      { label: "Priority", value: "Responsive hierarchy" },
      { label: "Tooling", value: "Fast Vite workflow" },
    ],
    timeline: [
      { phase: "Concept", detail: "Defined the feed-oriented layout and content structure." },
      { phase: "Frontend Build", detail: "Implemented reusable UI sections with React and Tailwind CSS." },
      { phase: "Performance Pass", detail: "Used a lightweight toolchain and cleaner rendering structure." },
      { phase: "Deployment", detail: "Released the demo as a shareable public frontend project." },
    ],
    overview: [
      "Social App was designed as a responsive interface inspired by modern social platforms, with attention to feed readability, spacing, and overall browsing flow.",
      "The project demonstrates my ability to create interfaces that feel active and content-rich without becoming cluttered or visually heavy.",
    ],
    problem: [
      "Social-style layouts can become difficult to scan when multiple content types compete for attention on the same screen.",
      "This project focused on building a clearer visual hierarchy so that the interface stays readable, responsive, and efficient across device sizes.",
    ],
    highlights: [
      "Responsive social-media-style layout",
      "Clear content hierarchy for feed-like browsing",
      "Optimized UI structure for smoother rendering",
      "Consistent spacing and card composition",
      "Modern frontend setup with Vite",
    ],
    workflow: [
      "Users browse a feed-oriented interface where content sections are structured for quick scanning.",
      "The layout adapts to screen width changes while preserving the balance between content density and readability.",
    ],
    architecture: [
      "ReactJS manages the component tree and UI rendering flow.",
      "Vite provides a lightweight development experience and faster frontend iteration.",
      "Tailwind CSS is used to keep styling consistent and responsive without creating unnecessary overhead.",
    ],
    technicalFocus: [
      "Built a feed-like interface with careful attention to responsiveness and presentation.",
      "Improved visual consistency and layout structure for content-heavy screens.",
      "Used a lightweight frontend toolchain to keep development and performance efficient.",
    ],
    challenges: [
      "Designing a social-style UI that feels dynamic without becoming visually noisy.",
      "Making content-heavy screens responsive while keeping spacing and alignment stable.",
      "Balancing speed, simplicity, and polish in the frontend structure.",
    ],
    deployment: [
      "The project was deployed as a public frontend demo to showcase the responsive UI and overall user experience.",
    ],
    outcomes: [
      "Social App reflects strong frontend execution in responsive UI composition, performance-minded structure, and interface polish.",
    ],
    stack: ["ReactJS", "Tailwind CSS", "Vite"],
  },
  "portfolio-website": {
    summary: "Personal portfolio with curated case studies.",
    category: "Portfolio Platform",
    intro:
      "A personal portfolio website built to present projects, experience, and technical strengths through a more polished editorial experience.",
    quickFacts: [
      { label: "Role", value: "Designer + developer" },
      { label: "Type", value: "Personal portfolio" },
      { label: "Framework", value: "Next.js" },
      { label: "Styling", value: "Tailwind CSS" },
    ],
    metrics: [
      { label: "Purpose", value: "Professional showcase" },
      { label: "Structure", value: "Projects + posts + profile" },
      { label: "Direction", value: "Expandable content model" },
    ],
    timeline: [
      { phase: "Foundation", detail: "Built the initial personal portfolio structure and visual direction." },
      { phase: "Content System", detail: "Organized sections for projects, education, posts, and contact." },
      { phase: "Case Studies", detail: "Expanded project cards into dedicated detail pages and richer storytelling." },
      { phase: "Iteration", detail: "Continued refining the site as a living showcase of work and growth." },
    ],
    overview: [
      "This portfolio brings together my work, technical background, and project storytelling in one place. Instead of listing projects as plain cards, the goal was to make the site feel curated and intentional.",
      "The project reflects how I think about presentation as part of engineering work: structure, readability, responsiveness, and a clear sense of visual identity all matter when showcasing technical projects.",
    ],
    problem: [
      "A simple portfolio can show projects, but it often fails to communicate depth, decision-making, and the context behind the work.",
      "I wanted a site that could grow from a basic showcase into a more flexible platform for detailed project pages, posts, and professional storytelling.",
    ],
    highlights: [
      "Project showcase with dedicated detail pages",
      "Responsive sections for skills, education, and experience",
      "Polished visual identity and consistent layout system",
      "Content structure designed to grow over time",
      "Clear separation between overview content and deeper case studies",
    ],
    workflow: [
      "Visitors land on a curated homepage that introduces my profile and selected work.",
      "From there, they can move into projects, read detailed case studies, explore posts, and review education or experience content in a cleaner structure.",
    ],
    architecture: [
      "Next.js provides routing, page organization, and a scalable app structure.",
      "Tailwind CSS supports fast visual iteration and keeps the styling system consistent.",
      "The content model is flexible enough to support project previews on listing pages and richer detail pages for deeper storytelling.",
    ],
    technicalFocus: [
      "Built a portfolio that goes beyond static sections by supporting richer project presentation.",
      "Focused on layout consistency, responsive behavior, and clean navigation across the site.",
      "Structured the codebase so content and UI can evolve without a full redesign.",
    ],
    challenges: [
      "Making the portfolio feel polished without becoming visually overloaded.",
      "Creating a structure that supports both short previews and long-form project detail.",
      "Balancing personal branding with practical maintainability.",
    ],
    deployment: [
      "The portfolio was deployed as a live public site so projects, experience, and updates could be shared in one central place.",
    ],
    outcomes: [
      "The portfolio itself became a product case study, showing not only finished work but also how I think about developer presentation, content structure, and frontend craft.",
    ],
    stack: ["Next.js", "Tailwind CSS"],
  },
};

export function getProjectSlug(project) {
  return slugify(project?.title || "");
}

export function getProjectDetail(project) {
  return projectDetails[getProjectSlug(project)] || null;
}

export function getProjectSummary(project) {
  const detail = getProjectDetail(project);
  if (detail?.summary) {
    return detail.summary;
  }

  const description = getProjectDescription(project);
  const firstSentence = description.split(".")[0]?.trim();
  return firstSentence || "Selected project.";
}

export function getProjectDescription(project) {
  const description = project?.description ?? "";
  return description.replace(/\s*Tech:\s*.+$/i, "").trim();
}

export function getProjectTechStack(project) {
  const detail = getProjectDetail(project);
  if (Array.isArray(detail?.stack) && detail.stack.length) {
    return detail.stack.slice(0, 6);
  }

  if (Array.isArray(project?.tags) && project.tags.length) {
    return project.tags.slice(0, 6);
  }

  const description = project?.description ?? "";
  const techMatch = description.match(/tech:\s*(.+?)(?:\.\s*$|$)/i);
  if (!techMatch?.[1]) {
    return [];
  }

  return techMatch[1]
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 6);
}
