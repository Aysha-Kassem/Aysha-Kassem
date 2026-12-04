import { slugify } from "./slugify";

const projectDetails = {
  "fall-detection-system-graduation-project": {
    summary: "AI-powered remote care with wearable IoT.",
    category: "AI + IoT Healthcare Platform",
    intro:
      "An end-to-end smart healthcare platform that combines wearable IoT hardware, AI-based fall prediction, a FastAPI backend, a React Native mobile app, and an admin dashboard to support detection, monitoring, and faster emergency response.",
    quickFacts: [
      { label: "Role", value: "Cross-layer product engineering" },
      { label: "Domain", value: "Smart healthcare" },
      { label: "Hardware", value: "ESP32 wearable bracelet" },
      { label: "App", value: "React Native + BLE" },
    ],
    links: [
      {
        label: "Admin Control Room",
        href: "https://fall-detection.ddns.net/admin/overview",
      },
    ],
    metrics: [
      { label: "Detection", value: "Fall now + fall soon outputs" },
      { label: "Care", value: "Caregiver + emergency workflows" },
      { label: "System", value: "Hardware, AI, backend, mobile, dashboard" },
    ],
    timeline: [
      {
        phase: "Foundation",
        detail:
          "Defined the healthcare problem, system boundaries, and the end-to-end product flow across hardware, AI, backend, and mobile.",
      },
      {
        phase: "Hardware + AI",
        detail:
          "Built the ESP32 wearable path and the motion-based prediction pipeline for immediate detection and early risk forecasting.",
      },
      {
        phase: "Platform Logic",
        detail:
          "Connected device ownership, alerts, emergency contacts, care links, and prediction handling through backend APIs and business rules.",
      },
      {
        phase: "Mobile Experience",
        detail:
          "Refined BLE provisioning, owner-only bracelet control, caregiver visibility, localization, and safer alert handling.",
      },
      {
        phase: "Operational View",
        detail:
          "Extended the platform with an admin dashboard for system visibility, user/device monitoring, and operational oversight.",
      },
    ],
    overview: [
      "This graduation project was designed as a full ecosystem rather than a single model or a simple app. The goal was to build a connected healthcare product that links wearable sensing, AI-powered prediction, backend decision logic, mobile monitoring, and caregiver support into one coherent system.",
      "The platform starts with an ESP32-based wearable bracelet, uses AI sequence models for fall detection and early fall-risk prediction, stores and coordinates data through a FastAPI backend, and exposes the experience through a mobile app and an admin dashboard. That combination made the project much closer to a real product than an isolated academic prototype.",
    ],
    problem: [
      "Falls are a major health risk for elderly users and people with mobility or neurological challenges, and delayed response can lead to serious complications.",
      "Many existing systems are expensive, fragmented, or focus on only one part of the problem, such as detection without caregiving context or monitoring without reliable device integration.",
      "We wanted to solve not only fall detection, but also early risk prediction, remote monitoring, emergency communication, BLE-based device setup, and practical caregiver workflows in one usable system.",
    ],
    highlights: [
      "ESP32 wearable bracelet with BLE provisioning and Wi-Fi connectivity",
      "Dual AI outputs for immediate fall detection and near-future fall risk prediction",
      "FastAPI backend for authentication, device management, alerts, predictions, and care relationships",
      "React Native mobile app for monitoring, emergency contacts, device connection, and caregiver workflows",
      "Admin dashboard for users, devices, alerts, and system-level visibility",
      "Role-based control rules so caregivers can monitor without taking over bracelet ownership",
    ],
    workflow: [
      "The bracelet is provisioned from the mobile app using Bluetooth Low Energy, which sends Wi-Fi credentials, device identifiers, and communication settings to the firmware.",
      "Once connected, the device streams structured telemetry that can be monitored, stored, and used for prediction workflows.",
      "The backend processes user, device, and care-management logic, stores alerts and health-related data, and coordinates prediction outcomes and system rules.",
      "The mobile app allows users to log in, manage their profile, connect the bracelet, review alerts, set emergency contacts, and participate in caregiver-linked monitoring flows.",
      "When risk or alert conditions are detected, the platform supports emergency-oriented follow-up through contacts, care links, and monitoring visibility.",
    ],
    architecture: [
      "The wearable hardware acts as the sensing and device endpoint layer, responsible for provisioning, connectivity, and structured reporting.",
      "The AI layer handles time-series motion analysis using models such as LSTM, BiGRU, and hybrid sequential architectures.",
      "The backend acts as the operational brain of the platform, enforcing business rules around authentication, ownership, care relationships, predictions, alerts, and system coordination.",
      "The mobile app is the primary user-facing interface, translating complex system behavior into practical monitoring and emergency workflows.",
      "The admin dashboard adds operational oversight and makes the platform feel like a complete product instead of a one-user demo.",
    ],
    technicalFocus: [
      "Improved BLE provisioning behavior so the app and firmware agree on payload format, status reporting, and failure handling.",
      "Worked on device ownership protection so the same bracelet cannot be silently claimed by multiple users.",
      "Refined owner-only bracelet actions, separating device administration from caregiver monitoring permissions.",
      "Improved network status feedback, device removal and re-linking, repeated alert handling, and overall mobile reliability in real-world conditions.",
      "Strengthened project documentation and architecture explanation so the system is easier to understand as a full product.",
    ],
    challenges: [
      "Aligning firmware, BLE payloads, mobile state, backend ownership rules, and AI workflows without fragile integration points.",
      "Handling repeated alert loops, misleading connection failures, and network-related edge cases in ways that do not overwhelm the user.",
      "Designing permission boundaries so caregivers have visibility without being allowed to interfere with the owner's hardware controls.",
      "Building for failure scenarios such as Wi-Fi issues, provisioning retries, device resets, translation inconsistencies, and reconnect flows.",
    ],
    deployment: [
      "The platform included backend APIs, mobile monitoring flows, hardware communication, and dashboard visibility as parts of one integrated product architecture.",
      "The project was approached as a real operational system, with attention to structured status reporting, system health behavior, and administrator visibility.",
    ],
    outcomes: [
      "The final result is a strong portfolio project that demonstrates embedded systems integration, AI inference workflows, backend logic, mobile UX, and caregiver-oriented product thinking in one system.",
      "It also shows my ability to work across layers, improve real-world reliability, enforce safe business rules, and turn a technically complex prototype into a more coherent end-to-end platform.",
    ],
    stack: [
      "FastAPI",
      "SQLAlchemy",
      "MySQL",
      "React Native",
      "Expo",
      "TypeScript",
      "BLE",
      "Redux Toolkit",
      "TensorFlow",
      "LSTM",
      "BiGRU",
      "ESP32",
      "MQTT",
      "Next.js",
    ],
  },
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
  "creative-industry": {
    summary: "Bilingual corporate site for a real Omani manufacturing client.",
    category: "Client Website · Corporate / Industrial",
    intro:
      "A production bilingual website built for Creative Industry, an Omani company producing industrial solutions and plastic packaging, pairing polished motion design with clear Arabic and English content for real customers.",
    quickFacts: [
      { label: "Role", value: "Frontend developer (client project)" },
      { label: "Client", value: "Creative Industry, Oman" },
      { label: "Languages", value: "Arabic (RTL) + English (LTR)" },
      { label: "Framework", value: "Next.js 14" },
    ],
    links: [
      {
        label: "Live Client Site",
        href: "https://creative-industry-55mg.vercel.app",
      },
    ],
    metrics: [
      { label: "Bilingual", value: "Full RTL Arabic + LTR English" },
      { label: "Motion", value: "Framer Motion, GSAP, Three.js" },
      { label: "Delivery", value: "Shipped to a live paying client" },
    ],
    timeline: [
      { phase: "Discovery", detail: "Mapped the client's services, product lines, and bilingual content needs for an industrial manufacturing audience." },
      { phase: "Content System", detail: "Structured pages for company background, products, and contact flows that work cleanly in both languages." },
      { phase: "Motion & 3D Layer", detail: "Layered in Framer Motion, GSAP, and Three.js for a modern, credible industrial-brand feel." },
      { phase: "Launch", detail: "Deployed the finished site to production on Vercel for the client to use publicly." },
    ],
    overview: [
      "Creative Industry was a real client engagement rather than a self-directed portfolio piece: an Omani company producing industrial solutions and plastic packaging needed a public website that felt credible to B2B customers in both Arabic and English.",
      "The project shows a different side of my frontend work than course-style builds — working from a client's actual business needs, translating that into a bilingual content structure, and shipping a production site that had to look and perform like a real company's front door.",
    ],
    problem: [
      "The client needed a single site that reads naturally for both Arabic (RTL) and English (LTR) visitors, without feeling like a translated afterthought in either direction.",
      "As an industrial and manufacturing company, the site also needed to feel established and trustworthy rather than templated, while still shipping on a realistic timeline.",
    ],
    highlights: [
      "Full bilingual support with proper RTL Arabic and LTR English layouts",
      "Dark and light theme options",
      "Fully responsive, mobile-first design",
      "Framer Motion, GSAP, and Three.js used for smooth animation and 3D visual accents",
      "Functional contact form wired up with Nodemailer",
      "SEO-conscious structure for a real public business site",
    ],
    workflow: [
      "Visitors land on a bilingual homepage that introduces the company, its industrial focus, and its product lines.",
      "They can move through service and product sections, read about the company's background and mission, and reach the team through a working contact form.",
      "Language and theme switches persist across the browsing session so the experience stays consistent as visitors explore.",
    ],
    architecture: [
      "Next.js 14 and React 18 provide the page structure, routing, and rendering strategy for a fast, SEO-friendly marketing site.",
      "Framer Motion and GSAP handle interaction and scroll-driven animation, while Three.js adds selective 3D visual detail without overloading the page.",
      "Nodemailer powers the contact form so enquiries reach the client directly by email.",
    ],
    technicalFocus: [
      "Built a bilingual layout system that correctly mirrors direction, spacing, and typography between Arabic and English rather than just swapping text.",
      "Balanced animation-heavy sections (Framer Motion, GSAP, Three.js) against load performance and mobile responsiveness.",
      "Worked directly against a real client's content and brand requirements instead of a self-defined spec.",
    ],
    challenges: [
      "Keeping layout, spacing, and visual rhythm consistent when the same components had to work correctly in both RTL and LTR modes.",
      "Introducing motion and 3D elements that feel premium without hurting performance on mobile devices.",
      "Translating a real client's industrial branding and product information into a clear, well-organized site structure.",
    ],
    deployment: [
      "The site is deployed to production on Vercel and used by the client as their live public website.",
    ],
    outcomes: [
      "Creative Industry demonstrates that I can take on real client work end to end: understanding a business's needs, building a bilingual production site, and shipping something a company actually uses to represent itself publicly.",
    ],
    stack: ["Next.js", "React", "Framer Motion", "GSAP", "Three.js", "Nodemailer"],
  },
  "clothes-donation-app": {
    summary: "Full-stack marketplace connecting clothing donors and recipients.",
    category: "Full-Stack Web App · Social Impact",
    intro:
      "A bilingual full-stack platform that lets people donate used clothes and lets others browse and claim them, built around a Node.js and MongoDB backend with an admin moderation layer.",
    quickFacts: [
      { label: "Role", value: "Full-stack developer" },
      { label: "Backend", value: "Node.js + Express" },
      { label: "Database", value: "MongoDB" },
      { label: "Uploads", value: "Multer + Cloudinary" },
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://clothes-donation-app.vercel.app/donations",
      },
    ],
    metrics: [
      { label: "Access", value: "Admin dashboard + moderation" },
      { label: "Security", value: "Helmet, rate limiting, validation" },
      { label: "Contact", value: "Direct WhatsApp handoff between users" },
    ],
    timeline: [
      { phase: "Planning", detail: "Defined the donor/recipient flow, categories, and moderation needs for a community clothing marketplace." },
      { phase: "Backend & Data Model", detail: "Built the Express API and MongoDB schema for donations, categories, locations, and status." },
      { phase: "Uploads & Moderation", detail: "Wired up Multer and Cloudinary for image handling, plus an admin panel to manage listings." },
      { phase: "Bilingual UI", detail: "Implemented server-rendered EJS views with Tailwind CSS and full Arabic/English support." },
      { phase: "Hardening & Deployment", detail: "Added Helmet, rate limiting, and input validation before deploying to a persistent Node host." },
    ],
    overview: [
      "Clothes Donation App is a community-driven platform for redistributing used clothing: donors list items with photos and details, and people looking for clothes can browse, filter, and reach out directly.",
      "Unlike the React/Next.js-heavy projects in my portfolio, this one is built on a classic server-rendered Node.js stack — Express, MongoDB, and EJS — which shows I can work comfortably outside a single framework when the project calls for it.",
    ],
    problem: [
      "Clothing donation is often informal and hard to coordinate: donors don't have an easy way to show what they have, and people looking for clothes don't have a simple way to browse what's available nearby.",
      "The platform needed to support real-world constraints — image uploads, categories, locations, moderation, and a low-friction way for two strangers to connect — while staying accessible in both Arabic and English.",
    ],
    highlights: [
      "Image uploads via Multer, stored and served through Cloudinary",
      "Direct WhatsApp integration so donors and recipients can connect instantly",
      "Filtering by category, location, and availability status",
      "Full Arabic/English bilingual interface with RTL support",
      "Admin panel for reviewing, approving, and managing donation listings",
      "Security hardening with Helmet.js, rate limiting, and input validation",
    ],
    workflow: [
      "A donor creates a listing with photos, a category, and a location, which is uploaded through Multer and stored on Cloudinary.",
      "Recipients browse and filter active donations by category, location, and availability.",
      "When someone finds an item they want, they reach the donor directly through an integrated WhatsApp link rather than an in-app messaging system.",
      "Admins can review, moderate, and manage donation status through a dedicated admin panel.",
    ],
    architecture: [
      "Express.js handles routing, server-rendered views, and API logic on top of Node.js.",
      "MongoDB stores donation listings, categories, and user-submitted data with a flexible document schema.",
      "EJS templates render the bilingual UI server-side, styled with Tailwind CSS.",
      "Multer handles multipart image uploads, which are passed to Cloudinary for hosting and delivery.",
      "Helmet, rate limiting, and validation middleware protect the app against common web vulnerabilities.",
    ],
    technicalFocus: [
      "Designed a MongoDB schema flexible enough for varied clothing categories, locations, and statuses.",
      "Implemented a full image upload pipeline from client form to Cloudinary storage.",
      "Built an admin moderation layer separate from the public donor/recipient experience.",
      "Applied server-side security practices (Helmet, rate limiting, validation) suited to a persistent Node deployment rather than a serverless one.",
    ],
    challenges: [
      "Coordinating image upload, storage, and display across Multer, Cloudinary, and server-rendered EJS views.",
      "Designing a moderation flow that keeps listings trustworthy without adding heavy friction for donors.",
      "Supporting full bilingual RTL/LTR rendering in a server-rendered template stack rather than a component framework.",
      "Choosing infrastructure (persistent hosting over serverless) to match the app's session and upload requirements.",
    ],
    deployment: [
      "The app is designed for persistent Node hosting such as Railway or Render, since it relies on sessions and file uploads rather than a stateless serverless model.",
    ],
    outcomes: [
      "Clothes Donation App shows I can build and ship a complete server-rendered full-stack product — data model, uploads, moderation, security, and bilingual UI — outside of the React/Next.js stack I use most often.",
    ],
    stack: ["Node.js", "Express.js", "MongoDB", "EJS", "Tailwind CSS", "Cloudinary", "Multer"],
  },
  "npdfs-calculator": {
    summary: "Clinical decision-support tool for diabetic foot risk scoring.",
    category: "Healthcare / Clinical Tool",
    intro:
      "A focused clinical web app that stratifies diabetic foot ulcer risk using a four-parameter scoring model, giving clinicians a fast, structured way to decide on next steps.",
    quickFacts: [
      { label: "Role", value: "Developer" },
      { label: "Domain", value: "Clinical decision support" },
      { label: "Scoring", value: "4-parameter model, 0-12 points" },
      { label: "Framework", value: "Next.js + TypeScript" },
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://npdfs-calculator.vercel.app",
      },
    ],
    metrics: [
      { label: "Risk Tiers", value: "Low, moderate, high classification" },
      { label: "Output", value: "Outpatient to emergency guidance" },
      { label: "Design", value: "Component-based scoring UI" },
    ],
    timeline: [
      { phase: "Model Definition", detail: "Translated the NPDFS clinical scoring criteria into a structured four-parameter model." },
      { phase: "Scoring Engine", detail: "Built the logic mapping combined scores to low/moderate/high risk tiers and recommended actions." },
      { phase: "UI Build", detail: "Implemented parameter cards, result displays, and progress indicators with Next.js and TypeScript." },
      { phase: "Launch", detail: "Deployed the tool to Vercel as a usable clinical reference demo." },
    ],
    overview: [
      "The NPDFS Calculator evaluates diabetic foot ulcer severity across four clinical dimensions — structural/sensory issues, wound characteristics, infection status, and vascular perfusion — and turns that into a clear risk score.",
      "The goal was to make a standardized scoring system fast and approachable to use, so a clinician can move from patient assessment to a recommended care pathway in a few clicks instead of manual scoring.",
    ],
    problem: [
      "Diabetic foot risk stratification typically relies on manual scoring against printed criteria, which is slow and easy to get inconsistent under time pressure.",
      "The tool needed to turn a structured but manual clinical scoring system into something usable at the point of care, without becoming a replacement for clinical judgment.",
    ],
    highlights: [
      "Four-parameter scoring system covering structural, wound, infection, and vascular factors",
      "Automated classification into low, moderate, or high risk tiers",
      "Actionable output such as outpatient reassessment, urgent referral with imaging, or emergency admission",
      "Component-based UI with individual parameter cards and clear result displays",
      "Explicit framing as clinical decision support, not a replacement for professional judgment",
    ],
    workflow: [
      "A clinician selects the relevant values across the four assessment dimensions using structured parameter cards.",
      "The app computes a combined score out of a maximum of 11-12 points as the inputs are selected.",
      "The result view maps the score to a risk tier and displays the corresponding recommended next step.",
    ],
    architecture: [
      "Next.js and TypeScript structure the app and keep the scoring logic type-safe and predictable.",
      "Tailwind CSS handles the layout for parameter cards, progress indicators, and result displays.",
      "The scoring and classification logic is implemented as a small, testable rules engine separate from the UI layer.",
    ],
    technicalFocus: [
      "Translated a real clinical scoring rubric into clean, typed application logic.",
      "Built a component-based UI that makes a multi-parameter assessment feel quick rather than form-heavy.",
      "Kept the tool clearly scoped as decision support, including explicit clinical disclaimers in the UI.",
    ],
    challenges: [
      "Accurately encoding clinical scoring criteria into application logic without misrepresenting edge cases.",
      "Presenting a four-dimensional assessment in a UI that stays fast to use in a clinical setting.",
      "Communicating risk output clearly while keeping the tool honest about its limits as decision support.",
    ],
    deployment: [
      "The tool is deployed on Vercel as a live, publicly accessible demo.",
    ],
    outcomes: [
      "The NPDFS Calculator shows I can take a domain-specific, real-world scoring system from a clinical field outside typical web development and turn it into a clean, usable tool — a natural complement to the healthcare focus of my graduation project.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  eventhub: {
    summary: "Led a multi-team build of a luxury event-planning marketplace.",
    category: "Team Project · Event-Planning Marketplace (Team Lead)",
    intro:
      "EventHub is a luxury event-planning marketplace built during a software training program with SpaceTech, an Alexandria-based software house and tech training provider. Three sub-teams worked in parallel on a Next.js frontend, a .NET Clean Architecture backend, and an AI planning assistant, serving three distinct roles: customers booking events, vendors offering services, and admins running the platform. I was team lead, worked hands-on in the frontend, helped the backend team where needed, and connected the AI Planner into the frontend experience.",
    quickFacts: [
      { label: "Role", value: "Team Lead + Frontend Developer" },
      { label: "Training", value: "SpaceTech, Alexandria" },
      { label: "My Focus", value: "Frontend, AI-to-frontend integration, backend support" },
      { label: "User Roles", value: "Customer, Vendor, Admin" },
    ],
    links: [
      { label: "Backend Repo", href: "https://github.com/Company-Training-Team2/project-backend-api" },
      { label: "AI Assistant Repo", href: "https://github.com/Company-Training-Team2/project-ai-assistant" },
    ],
    metrics: [
      { label: "Leadership", value: "Led frontend, backend, and AI sub-teams" },
      { label: "Scope", value: "Customer, vendor, and admin experiences" },
      { label: "Integration", value: "Typed service layer bridging UI, AI, and API" },
    ],
    timeline: [
      { phase: "Planning", detail: "Split the platform into customer, vendor, and admin experiences and organized the frontend, backend, and AI sub-teams around them." },
      { phase: "Frontend Foundation", detail: "Set up the Next.js App Router structure, design system, auth flows, and typed API service layer." },
      { phase: "Core Flows", detail: "Built vendor discovery, the booking wizard, premium packages, and the customer profile experience." },
      { phase: "AI + Backend Bridge", detail: "Connected the AI Planner chat into the frontend's booking and vendor data, and worked with the backend team on request/response shapes as endpoints came online." },
      { phase: "Admin Portal", detail: "Shipped the full admin portal: dashboard, user management, vendor directory, analytics, and reports." },
    ],
    overview: [
      "EventHub was built during a structured training program with SpaceTech, a software house and training provider in Alexandria that runs full-stack, frontend, backend, and AI tracks. Rather than a single tutorial-style build, the training split trainees into sub-teams working across separate repositories — a Next.js frontend, a .NET backend, and an AI assistant — to mirror how a real product team operates.",
      "The product itself is a luxury event-planning marketplace: hosts book vetted vendors for weddings, corporate galas, private dining, and decor, vendors list and manage their services, and admins run the platform behind the scenes. As team lead, I was responsible for keeping the three sub-teams aligned, while also working hands-on in the frontend, supporting the backend team when they needed a hand, and owning the connection between the AI Planner and the rest of the app.",
    ],
    problem: [
      "With three separate repos and sub-teams building in parallel, the biggest risk wasn't any single feature — it was integration drift between the frontend's expectations, the backend's actual API shape, and what the AI assistant could realistically support.",
      "The backend and AI services were still catching up to the frontend for large parts of the build, so the team needed a way to keep building real screens without waiting on every endpoint to exist first, while still delivering three genuinely different user experiences (customer, vendor, admin) that all had to feel like one coherent product.",
    ],
    highlights: [
      "Customer marketplace: vendor discovery and search across categories (Weddings, Corporate Galas, Private Dining, Decor & Florals), vendor profiles with a 40-point vetting badge, ratings, and pricing",
      "Three-tier premium packages (Intimate, Signature, Grand Estate) with concierge-style positioning for higher-touch bookings",
      "Multi-step booking wizard: date/guest selection, package choice, checkout, and confirmation, plus bookings history and payment method management",
      "AI Planner chat interface for guided event planning, wired into the same booking and vendor data as the rest of the app",
      "Vendor entry point (\"Partner With Us\") for vendor registration and profile completion, with a fuller vendor management dashboard (services, availability, booking requests, analytics) scoped as a next phase",
      "Full admin portal: dashboard with platform KPIs, user management, vendor directory and approval queue, analytics charts, and reports",
      "Auth and role-based route guards separating customer, vendor, and admin access",
    ],
    workflow: [
      "Customers browse and filter vendors by category and city, compare vendor profiles and pricing, and move through the Reserve → Checkout → Success booking wizard or choose one of the three premium packages for a more curated experience.",
      "The AI Planner offers a chat-based entry point into the same booking and vendor data the rest of the app uses, so a customer can describe an event and get guided toward the right vendors and package.",
      "Vendors start from a dedicated \"Partner With Us\" flow to register and complete their profile; the fuller vendor dashboard for managing services, availability, and incoming booking requests was scoped as follow-up work beyond the training window.",
      "Admins operate a separate portal for platform-wide oversight: reviewing and approving vendors, managing users, and monitoring bookings and performance through analytics and reports.",
      "Behind all three experiences, a typed service layer in the frontend talks to the .NET backend, falling back to typed fixture data for endpoints the backend hadn't shipped yet so screens stayed usable while integration caught up.",
    ],
    architecture: [
      "The frontend is a Next.js 16 App Router application (React 19, Tailwind CSS v4, Radix UI primitives) organized by feature: auth, vendor browsing, booking, AI planner, vendor onboarding, and admin.",
      "The backend follows Clean Architecture in C# (.NET), split into API, Application, Domain, and Infrastructure layers, giving the team a clear boundary between HTTP concerns and business logic.",
      "The AI assistant runs as its own service, designed to plug into the same booking and vendor data model rather than being bolted on separately — this was the seam I worked on most directly, alongside my frontend work.",
      "A shared typed service layer (`auth.service`, `booking.service`, `vendor.service`, `event.service`) is where frontend, backend, and AI work had to agree on contracts.",
    ],
    technicalFocus: [
      "Led the team across frontend, backend, and AI sub-teams: setting priorities, agreeing on API contracts before every backend endpoint existed, and unblocking teammates when work crossed repo boundaries.",
      "Built the core customer experience in the frontend — vendor marketplace, premium packages, and the booking wizard — plus the admin portal's dashboard, vendor directory, and analytics views.",
      "Connected the AI Planner to the frontend's booking and vendor service layer so its chat-based suggestions map to real, bookable data instead of being a disconnected demo.",
      "Picked up backend tasks alongside the .NET team when the frontend was blocked on an endpoint, to keep both sides of the build moving.",
      "Designed the frontend's mock-data strategy so screens could ship ahead of backend readiness, using field names that mirror real backend entities to keep the eventual swap-over low-risk.",
    ],
    challenges: [
      "Keeping three parallel repos (frontend, backend, AI) integration-compatible without constant blocking, especially while the backend's public endpoints were still being built out.",
      "Leading a team through unclear or shifting scope — the vendor's own management dashboard, budget planner, and booking history were intentionally left open and had to be sequenced rather than rushed.",
      "Balancing my own hands-on delivery work (frontend, AI integration, backend support) with team-lead responsibilities like unblocking teammates and reviewing how pieces fit together across three very different user roles.",
    ],
    deployment: [
      "The frontend is deployed to Vercel; the backend and AI services were developed and run for the training program rather than kept on permanent public infrastructure.",
    ],
    outcomes: [
      "EventHub is the clearest example in my portfolio of leading a team through a multi-service, multi-role build — not just writing frontend code, but keeping frontend, backend, and AI work integration-ready across three separate repositories while three distinct user experiences (customer, vendor, admin) took shape.",
      "It also reflects real-world product conditions from a SpaceTech training engagement: incomplete backend endpoints, evolving scope, and the need to make pragmatic calls (like the mock-data strategy) so the team could keep shipping.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Radix UI", "Axios", ".NET", "C#", "Clean Architecture"],
  },
  chefnear: {
    summary: "Helped build the frontend for an Arabic home-food marketplace.",
    category: "Team Project · Home-Food Marketplace (Frontend Contributor)",
    intro:
      "ChefNear is a fully Arabic, RTL home-food marketplace connecting local home chefs with customers looking for authentic home-cooked meals and catering, built during a SpaceTech training team project. I contributed to the frontend build rather than leading it, working alongside the team on the customer-facing React interface.",
    quickFacts: [
      { label: "Role", value: "Frontend contributor" },
      { label: "Team", value: "SpaceTech training team" },
      { label: "Frontend", value: "React + TypeScript + Vite" },
      { label: "Language", value: "Arabic, RTL interface" },
    ],
    links: [],
    metrics: [
      { label: "Marketplace", value: "Home chefs + customer ordering" },
      { label: "Roles", value: "Customer browsing vs. chef onboarding" },
      { label: "Interface", value: "Fully Arabic, right-to-left layout" },
    ],
    timeline: [
      { phase: "Setup", detail: "Started from a React + TypeScript + Vite frontend and built out the marketplace UI." },
      { phase: "Customer Experience", detail: "Built browsing, categories, dish cards, and ordering-facing UI for discovering local chefs and dishes." },
      { phase: "Chef Side", detail: "Worked on the chef-facing entry points: joining as a chef, and the structure for a chef dashboard." },
      { phase: "Polish", detail: "Refined the Arabic RTL layout, navigation, and footer/site-map structure across the app." },
    ],
    overview: [
      "ChefNear is a home-food marketplace built entirely in Arabic with a right-to-left interface: customers discover local home chefs, browse dishes by category (main dishes, Middle Eastern food, desserts, salads, drinks, pasta, appetizers), and order catering for events, while chefs can join the platform and manage their offerings.",
      "This was a SpaceTech training team project where I worked as a frontend contributor rather than the lead — helping build out the React interface alongside the rest of the team, focused mainly on the customer-facing marketplace experience.",
    ],
    problem: [
      "Home-cooked food and small local chefs are often discovered informally, through word of mouth or social media, with no structured way to browse dishes, compare chefs, or order for a one-off event like a family gathering.",
      "The frontend needed to present a marketplace that felt trustworthy and easy to browse in Arabic, while also giving chefs a clear path to join and be discovered.",
    ],
    highlights: [
      "Customer marketplace: browse chefs and dishes by category, see ratings and pricing, and order dishes or request catering for events",
      "Chef-facing entry points: \"Join as a chef\" (add your kitchen) flow and a chef dashboard area for managing listings",
      "Fully Arabic, right-to-left interface, including navigation, dish cards, and footer site-map",
      "Newsletter signup and a clear help/support structure (FAQ, help center, terms, safety and quality standards)",
    ],
    workflow: [
      "Customers land on the ChefNear homepage, browse dishes and chefs by category, and can order individual dishes or request catering for larger events.",
      "Chefs join through a dedicated onboarding entry point and get access to a dashboard area for their listings.",
      "The whole experience — navigation, content, and forms — is built right-to-left for a native Arabic-reading audience rather than as a translated afterthought.",
    ],
    architecture: [
      "The frontend is a React + TypeScript single-page app built with Vite, styled with Tailwind CSS.",
      "Routing and layout are structured around two audiences: the customer-facing marketplace (discovery, categories, catering) and the chef-facing area (onboarding, dashboard).",
    ],
    technicalFocus: [
      "Contributed to the customer-facing marketplace UI: category browsing, dish cards, and the homepage layout.",
      "Worked on RTL-aware layout details so Arabic text, icons, and navigation read correctly right-to-left throughout the app.",
      "Helped structure the chef-facing entry points (join as a chef, dashboard area) alongside the rest of the frontend team.",
    ],
    challenges: [
      "Keeping a content-dense marketplace homepage (categories, featured dishes, chefs, catering, newsletter) organized and easy to scan in Arabic RTL.",
      "Coordinating frontend work as part of a team rather than owning the whole build, which meant keeping my changes consistent with patterns other teammates had already set.",
    ],
    deployment: [
      "The frontend is deployed on Vercel as a live, publicly accessible demo.",
    ],
    outcomes: [
      "ChefNear shows I can step into an existing team's frontend and contribute effectively — working within established patterns on a fully Arabic, RTL product — rather than only building projects from scratch on my own.",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
  },
  "junior-hub": {
    summary: "Led a multi-team build of an EdTech platform for school students.",
    category: "Team Project · EdTech Platform (Team Lead)",
    intro:
      "Junior Hub is an EdTech platform for school students aged 11-18 at SpaceTech, helping them discover a career track (Frontend, Data, Game Dev, and more), learn through structured lessons, connect with mentors, and work in squads on sprint-based internship projects. I lead the team building it — a Next.js web app, a separate admin dashboard, a .NET 9 backend, and a Python AI service — across UI/UX, frontend, backend, AI, QA, and mobile sub-teams.",
    quickFacts: [
      { label: "Role", value: "Team Lead + Full-Stack Developer" },
      { label: "Users", value: "Students, guardians, mentors, teachers, admins" },
      { label: "My Focus", value: "Frontend, admin dashboard, backend, AI integration" },
      { label: "Team", value: "UI/UX, Frontend, .NET Backend, AI, QA, Mobile" },
    ],
    links: [
      { label: "Team Org", href: "https://github.com/junior-hub-eg" },
      { label: "Live App", href: "https://junor-hub-front.vercel.app" },
      { label: "Admin Dashboard", href: "https://junior-hub-admin.vercel.app" },
    ],
    metrics: [
      { label: "Leadership", value: "Led frontend, backend, AI, QA, and mobile sub-teams" },
      { label: "Scope", value: "Student, guardian, mentor, teacher, and admin experiences" },
      { label: "Real-time", value: "SignalR live task boards and leaderboards" },
    ],
    timeline: [
      { phase: "Foundation", detail: "Scoped the product from a PRD and a six-sprint plan; set up the Next.js frontend, .NET 9 Clean Architecture backend, and role-based routing for every role." },
      { phase: "Track Discovery", detail: "Built the AI-guided interview that places each student into one of eight tracks with a match percentage, backed by a Python AI service." },
      { phase: "Learning & Mentorship", detail: "Shipped lessons, quizzes, XP/badges/streaks, and mentor matching and profiles." },
      { phase: "Internship Squads", detail: "Built sprint-based squads with task boards, leaderboards, live SignalR updates, GitHub/Figma activity tracking, and monitor/mentor review flows." },
      { phase: "Admin & Polish", detail: "Split the admin panel into its own app, added first-visit tours for every role, and an Arabic/English bilingual RTL layout throughout." },
    ],
    overview: [
      "Junior Hub helps school students figure out and start a tech career path: an AI-guided interview recommends a track (Frontend, Data, Game Dev, and others), students work through lessons and quizzes to earn XP and badges, get matched with a mentor, and eventually join a squad for a sprint-based internship project with real tasks, deadlines, and a leaderboard.",
      "As team lead, I set the technical direction across four services — a student-facing Next.js app, a separate Next.js admin dashboard, a .NET 9 Clean Architecture backend, and a Python AI service — while personally building the majority of both frontends and a large share of the backend myself, alongside teammates on backend, AI, QA, and mobile.",
    ],
    problem: [
      "Students have little structured way to explore tech career tracks, learn at their own pace, find a relevant mentor, and get real internship-style project experience, all in one bilingual (Arabic/English) platform built for their age group.",
      "Coordinating five sub-teams (UI/UX, Frontend, Backend, AI, QA, Mobile) against a shared PRD meant the risk wasn't any one feature, but keeping every service's contracts — auth tokens, API shapes, the AI interview protocol — in sync as the build moved sprint to sprint.",
    ],
    highlights: [
      "AI-guided Track Discovery interview (voice or text, Arabic or English) that returns the top 3 matching tracks with a match percentage",
      "Structured lessons and quizzes per track with XP, streaks, and badges, plus a track-aware student assistant chatbot",
      "Mentor directory and matching, with mentor-side student management",
      "Sprint-based internship squads: task boards, leave requests, at-risk squad flags, GitHub/Figma activity tracking, peer evaluation, and a public portfolio per student",
      "Live task board and leaderboard updates over SignalR as squads complete tasks",
      "A separate admin dashboard covering students, squads, mentors, tracks, roles, projects, certificates, reports, and approvals",
      "First-visit guided tours for every role, and a full Arabic (RTL) / English bilingual interface",
    ],
    workflow: [
      "A student registers (with guardian consent, per the product spec), completes the AI Track Discovery interview, and gets matched to a track with a percentage fit.",
      "They work through that track's lessons and quizzes, earning XP, streaks, and badges, and can choose or change a mentor along the way.",
      "Once ready, a student joins a squad for a sprint-based internship project: a shared task board with deadlines, evidence submission, and monitor/mentor review (approve, return, or extend), with live updates and a school-wide leaderboard.",
      "Mentors, teachers, and admins each get a role-specific area — from managing a mentor's own students to full platform administration in the separate AdminDash app.",
    ],
    architecture: [
      "The student-facing frontend is a Next.js 16 app (App Router, TypeScript, Tailwind v4) with routing split by role (/learner, /guardian, /mentor, /admin-adjacent areas) and a typed API client talking to the .NET backend.",
      "The admin dashboard is a separate Next.js app (split out from the main frontend) so only admin accounts can reach it, talking to the same backend.",
      "The backend is ASP.NET Core (.NET 9) in Clean Architecture (Domain, Application, Infrastructure, Api), with EF Core/SQL Server, JWT auth, and a SignalR hub for live task-board and leaderboard updates.",
      "The AI service is a stateless Python/FastAPI service behind the Track Discovery interview and the student assistant chatbot, using Groq-hosted models for speech-to-text, the interview itself, text-to-speech, and tool-calling chat, reached by the backend over a signed, authenticated contract.",
    ],
    technicalFocus: [
      "Led planning and task breakdown across sub-teams, reviewed pull requests, and managed the Git branching/merge workflow for a multi-repo, multi-service build.",
      "Built the student-facing frontend and the admin dashboard end-to-end, including the bilingual Arabic/English RTL layout, onboarding tours, and the gamified learning and internship UI.",
      "Drove the majority of the .NET backend's feature work (auth, tracks, mentorship, interns/squads, admin endpoints) alongside backend teammates, and wired the frontend to the AI service's Track Discovery contract.",
      "Kept frontend, backend, and AI contracts in sync as the product moved through its six-sprint plan, from a PRD and spec documents rather than an open-ended brief.",
    ],
    challenges: [
      "Coordinating five sub-teams against one shared PRD and data-contract spec without constant blocking, especially where the AI service's interview protocol, the backend's entities, and the frontend's screens all had to agree.",
      "Designing for five different roles (student, guardian, mentor, teacher, admin) without the product feeling like five disconnected apps.",
      "Building real-time features (live task boards, leaderboards) that stay consistent across a squad of students working at the same time.",
      "Shipping a fully bilingual, RTL-aware product for a young audience, where clarity and tone matter as much as functionality.",
    ],
    deployment: [
      "The student frontend and admin dashboard are deployed on Vercel; the .NET backend is deployed with Swagger enabled for the demo; the AI service is deployed as its own service reachable only by the backend.",
    ],
    outcomes: [
      "Junior Hub is my largest and most current leadership role: directing a five-discipline team through a PRD-driven, multi-sprint build of a real product, while remaining the primary hands-on developer across two of its four services.",
      "It demonstrates end-to-end ownership — from sprint planning and PR review to shipping bilingual, real-time, role-based product surfaces — at a scale beyond a single-repo project.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", ".NET 9", "C#", "SignalR", "EF Core", "SQL Server", "Python", "FastAPI"],
  },
};

const projectLiveUrlOverrides = {
  "real-time-collaborative-code-editor": "http://92.5.110.45:3000",
};

export function getProjectSlug(project) {
  return slugify(project?.title || "");
}

export function getProjectLiveUrl(project) {
  return projectLiveUrlOverrides[getProjectSlug(project)] || project?.live_url;
}

export function getProjectDetail(project) {
  return projectDetails[getProjectSlug(project)] || null;
}

export function getProjectExtraLinks(project) {
  const detail = getProjectDetail(project);
  return Array.isArray(detail?.links) ? detail.links : [];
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
