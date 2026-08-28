-- Optional: clear existing data before inserting fresh content.
-- Uncomment the deletes below if you want a clean start.
-- delete from public.skills;
-- delete from public.services;
-- delete from public.education;
-- delete from public.projects;
-- delete from public.posts;
-- delete from public.content_blocks;

insert into public.content_blocks (key, value, group_name, "order") values
  ('hero_kicker', 'Full Stack Web Developer', 'hero', 1),
  ('hero_name', 'Aysha Kassem', 'hero', 2),
  ('hero_subtitle', 'Full Stack Web Developer building end-to-end web apps with modern UI, reliable APIs, and scalable back-end services.', 'hero', 3),
  ('hero_badge_1', 'React and Next.js', 'hero', 4),
  ('hero_badge_2', 'Node.js & FastAPI', 'hero', 5),
  ('hero_badge_3', 'REST APIs & Databases', 'hero', 6),
  ('about_title', 'Professional Summary', 'about', 10),
  ('about_role', 'Full Stack Web Developer', 'about', 11),
  ('about_paragraph_1', 'Full Stack Web Developer with a background in Computer Engineering. Experienced in building modern, responsive, and scalable web applications using ReactJS, JavaScript, and Tailwind CSS, with reliable backend services.', 'about', 12),
  ('about_paragraph_2', 'Builds end-to-end solutions by combining clean UI with RESTful APIs, databases, and backend logic. Works with Node.js, FastAPI (Python), PHP, MySQL, and Laravel basics. Based in Alexandria, Egypt and open to remote work.', 'about', 13),
  ('contact_heading', 'Contact', 'contact', 20),
  ('contact_subheading', 'Alexandria, Egypt · Open to Remote', 'contact', 21),
  ('contact_intro', 'Lets start a project together.', 'contact', 22),
  ('contact_body', 'Reach out any time to discuss roles, collaborations, or freelance opportunities.', 'contact', 23),
  ('contact_email', 'ayshakassem59@gmail.com', 'contact', 24),
  ('contact_phone', '+201096384780', 'contact', 25);

insert into public.skills (title, category, icon_key, "order") values
  ('HTML5', 'Front-End Development', 'html', 1),
  ('CSS3', 'Front-End Development', 'css', 2),
  ('JavaScript (ES6+)', 'Front-End Development', 'javascript', 3),
  ('Bootstrap', 'Front-End Development', 'bootstrap', 4),
  ('Tailwind CSS', 'Front-End Development', 'tailwind', 5),
  ('ReactJS', 'Front-End Development', 'react', 6),
  ('React Router DOM', 'Front-End Development', 'reactrouter', 7),
  ('Redux', 'Front-End Development', 'redux', 8),
  ('Responsive Web Design', 'Front-End Development', 'responsive', 9),
  ('RESTful APIs', 'Front-End Development', 'api', 10),
  ('PHP', 'Back-End Development (Beginner)', 'php', 1),
  ('MySQL', 'Back-End Development (Beginner)', 'mysql', 2),
  ('Laravel (Basics)', 'Back-End Development (Beginner)', 'laravel', 3),
  ('Node.js', 'Back-End Development (Beginner)', 'nodejs', 4),
  ('FastAPI (Python)', 'Back-End Development (Beginner)', 'fastapi', 5),
  ('Git', 'Tools and Technologies', 'git', 1),
  ('GitHub', 'Tools and Technologies', 'github', 2),
  ('Visual Studio Code', 'Tools and Technologies', 'vscode', 3),
  ('Figma (Basics)', 'Tools and Technologies', 'figma', 4),
  ('JavaScript', 'Programming Languages', 'javascript', 1),
  ('PHP (Proficient)', 'Programming Languages', 'php', 2),
  ('C (Basics)', 'Programming Languages', 'c', 3),
  ('Java (Basics)', 'Programming Languages', 'java', 4),
  ('Python (Basics)', 'Programming Languages', 'python', 5),
  ('Arabic (Native)', 'Languages', 'language', 1),
  ('English (Intermediate - B1)', 'Languages', 'language', 2),
  ('Team Collaboration', 'Soft Skills', 'soft', 1),
  ('Communication', 'Soft Skills', 'soft', 2),
  ('Problem Solving', 'Soft Skills', 'soft', 3),
  ('Time Management', 'Soft Skills', 'soft', 4);

insert into public.services (title, description, icon_key, "order") values
  ('Responsive Frontend Development', 'Build modern, responsive interfaces that look great on every device.', 'monitor', 1),
  ('Full Stack Web Applications', 'Deliver complete web apps from UI to backend services with clean architecture.', 'work', 2),
  ('Backend API Development', 'Design and build RESTful APIs using Node.js and FastAPI.', 'api', 3),
  ('Database & Authentication', 'Set up secure data models, auth flows, and integrations with MySQL and Laravel basics.', 'work', 4),
  ('UI/UX Collaboration', 'Translate design systems into polished, user-friendly interfaces.', 'monitor', 5);

insert into public.education (title, subtitle, date_range, description, icon_key, sort_date, "order") values
  ('Bachelor''s Degree in Computer Engineering', 'Pharos University in Alexandria (PUA) - In collaboration with KTH, Sweden', '2020 - Present', 'GPA: 3.6', 'school', '2026-06-30', 1),
  ('Skills Dynamix - Front-End Development Track', 'Training and Certifications', 'Sep 2023 - Jan 2024', 'Completed front-end development track.', 'school', '2024-01-31', 2),
  ('Skills Dynamix - Back-End Development Track', 'Training and Certifications', 'Dec 2024 - Jul 2025', 'Completed back-end development fundamentals track.', 'school', '2025-07-31', 3),
  ('Route Academy - Front-End Web Development', 'Training and Certifications', 'Feb 2025 - Present', 'Ongoing front-end web development training.', 'school', '2026-03-31', 4),
  ('Web Master - Front-End Developer Intern (Remote)', 'Work Experience', 'Jul 2024 - Aug 2024', 'Built responsive UIs with HTML, CSS, JavaScript, and ReactJS. Improved responsiveness and collaborated in agile sprints using Git and GitHub.', 'work', '2024-08-31', 5),
  ('CodSoft - Front-End Intern (Remote)', 'Work Experience', 'Oct 2024', 'Built reusable React components, improved UI consistency, and applied clean code principles.', 'work', '2024-10-31', 6);

insert into public.projects (title, description, image_url, live_url, repo_url, show_on_home, "order") values
  ('Fall Detection System (Graduation Project)', 'End-to-end AI-based fall detection and remote care platform combining an ESP32 wearable, dual AI outputs for fall detection and early risk prediction, a FastAPI backend, a React Native app, and an admin dashboard. Tech: FastAPI, SQLAlchemy, MySQL, React Native, Expo, TypeScript, BLE, Redux Toolkit, TensorFlow, LSTM, BiGRU, ESP32, MQTT.', '', '', 'https://github.com/Aysha-Kassem/graduating-project', true, 0),
  ('Real-Time Collaborative Code Editor', 'Built a real-time collaborative code editor for pair programming and remote technical sessions with private rooms, access requests, live synchronization, remote cursors, multi-language editing, folder upload, and WebRTC audio/video. Tech: Next.js, React, TypeScript, Socket.IO, WebRTC, Monaco Editor, Node.js, PM2, Nginx, Oracle Cloud, Let''s Encrypt.', '', 'http://92.5.110.45:3000', 'https://github.com/Aysha-Kassem/collaborative-code-editor', true, 1),
  ('EventHub', 'Led a SpaceTech training program team building a luxury event-planning marketplace for customer, vendor, and admin roles, spanning a Next.js frontend, a .NET Clean Architecture backend, and an AI planning assistant. Worked as team lead: built the core frontend experience, connected the AI Planner into the frontend, and supported the backend team. Tech: Next.js, React, TypeScript, Tailwind CSS, Radix UI, Axios, .NET, C#.', '', 'https://project-web-frontend-two.vercel.app', 'https://github.com/Company-Training-Team2/project-web-frontend', true, 2),
  ('Creative Industry', 'Built a bilingual (Arabic/English) corporate website for Creative Industry, an Omani manufacturing and industrial packaging company, with RTL/LTR support, dark/light themes, and motion-rich UI. Tech: Next.js, React, Framer Motion, GSAP, Three.js, Nodemailer.', '', 'https://creative-industry-55mg.vercel.app', 'https://github.com/Aysha-Kassem/Creative-Industry', true, 3),
  ('Fresh Cart', 'Developed a modern e-commerce UI with product listings, routing, and responsive layouts. Tech: Next.js, TypeScript, Tailwind CSS.', '', 'https://fresh-cart-six-kappa.vercel.app', 'https://github.com/Aysha-Kassem/Fresh-Cart', true, 4),
  ('Clothes Donation App', 'Full-stack bilingual platform for donating and finding used clothes, with image uploads, category/location filtering, WhatsApp contact handoff, and an admin moderation panel. Tech: Node.js, Express, MongoDB, EJS, Tailwind CSS, Cloudinary, Multer.', '', 'https://clothes-donation-app.vercel.app/donations', 'https://github.com/Aysha-Kassem/clothes-donation-app', false, 5),
  ('NPDFS Calculator', 'Clinical decision-support tool that stratifies diabetic foot ulcer risk using a four-parameter scoring model, mapping results to outpatient, urgent-referral, or emergency care recommendations. Tech: Next.js, TypeScript, Tailwind CSS.', '', 'https://npdfs-calculator.vercel.app', 'https://github.com/Aysha-Kassem/NPDFS-Calculator', false, 6),
  ('Exclusive Shopping', 'Built reusable UI components and dynamic user interactions for a shopping interface. Tech: ReactJS, Tailwind CSS.', '', 'https://exclusiveshopping.surge.sh', 'https://github.com/Aysha-Kassem/-Exclusive-Shopping', false, 7),
  ('Social App', 'Designed a responsive social-media-style interface with clean layout and optimized performance. Tech: ReactJS, Tailwind CSS, Vite.', '', 'https://social-app-coral-alpha.vercel.app', 'https://github.com/Aysha-Kassem/Social-App', false, 8),
  ('Portfolio Website', 'Created an interactive personal portfolio showcasing projects and technical skills. Tech: Next.js, Tailwind CSS.', '', 'https://ayshakassem.surge.sh', 'https://github.com/Aysha-Kassem/Aysha-Kassem', false, 9),
  ('ChefNear', 'Contributed to the frontend of ChefNear, a fully Arabic RTL home-food marketplace connecting local chefs with customers for dish ordering and catering, as part of a SpaceTech training team. Worked on the customer-facing marketplace UI and chef-facing entry points. Tech: React, TypeScript, Vite, Tailwind CSS.', '', 'https://chef-near-front-end.vercel.app', 'https://github.com/SpaceTech-Team-2/ChefNear-FrontEnd', false, 10);

insert into public.posts (title, slug, summary, content, cover_image_url, image_urls, category, published_at) values
  ('Graduating with the Fall Detection Smart Bracelet', 'graduation-fall-detection-smart-bracelet', 'After months of dedication, my team and I successfully completed and defended our graduation project — an AI-powered fall detection platform — at Pharos University.', E'After months of dedication, learning, and teamwork, my team and I successfully completed and defended our graduation project, "Fall Detection Smart Bracelet," at the Faculty of Engineering, Computer Engineering Department, Pharos University in Alexandria.\nThe project was more than a graduation requirement. It combined Embedded Systems, Artificial Intelligence, IoT, Backend Development, Mobile Application Development, and Dashboard Design into one connected smart healthcare platform for detecting falls in real time and improving patient safety. You can read the full technical breakdown in my Fall Detection System case study on the Projects page.\nI am grateful to my teammates, Abdelrahman Mustafa, Mohamed Kamal, Nada Etman, and Ali Tamer, for their hard work and support throughout this journey, and to our supervisor, Assoc. Prof. Dr. Wessam M. Salama, for her guidance, feedback, and encouragement from start to finish.\nThis is the beginning of a new chapter, and I am excited to keep learning, building, and taking on new opportunities.', '/posts/graduation-fall-detection/team-with-poster.jpg', array['/posts/graduation-fall-detection/team-with-poster.jpg', '/posts/graduation-fall-detection/team-with-poster-alt.jpg', '/posts/graduation-fall-detection/celebration-with-flowers.jpg', '/posts/graduation-fall-detection/project-book-closeup.jpg', '/posts/graduation-fall-detection/portrait.jpg'], 'Milestone', '2026-07-01');
