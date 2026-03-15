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
  ('hero_subtitle', 'Full Stack Web Developer with a front-end focus. I build modern, responsive, and scalable web apps with React, JavaScript, and Tailwind CSS.', 'hero', 3),
  ('hero_badge_1', 'React and Next.js', 'hero', 4),
  ('hero_badge_2', 'Tailwind CSS', 'hero', 5),
  ('hero_badge_3', 'REST APIs', 'hero', 6),
  ('about_title', 'Professional Summary', 'about', 10),
  ('about_role', 'Full Stack Web Developer (Front-End Focus)', 'about', 11),
  ('about_paragraph_1', 'Full Stack Web Developer with a strong front-end focus and a background in Computer Engineering. Experienced in building modern, responsive, and scalable web applications using ReactJS, JavaScript, and Tailwind CSS.', 'about', 12),
  ('about_paragraph_2', 'Collaborates with UI/UX designers and development teams to deliver clean, user-friendly interfaces and optimized performance. Familiar with back-end fundamentals and RESTful APIs for effective front-end and back-end integration. Based in Alexandria, Egypt and open to remote work.', 'about', 13),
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
  ('React and Next.js Applications', 'Develop scalable web apps with clean architecture and reusable components.', 'work', 2),
  ('UI/UX Collaboration', 'Translate design systems into polished, user-friendly interfaces.', 'monitor', 3),
  ('API Integration', 'Connect front-end apps with RESTful APIs for full-stack experiences.', 'api', 4);

insert into public.education (title, subtitle, date_range, description, icon_key, "order") values
  ('Bachelor\'s Degree in Computer Engineering', 'Pharos University in Alexandria (PUA) - In collaboration with KTH, Sweden', '2020 - Present', 'GPA: 3.6', 'school', 1),
  ('Skills Dynamix - Front-End Development Track', 'Training and Certifications', 'Sep 2023 - Jan 2024', 'Completed front-end development track.', 'school', 2),
  ('Skills Dynamix - Back-End Development Track', 'Training and Certifications', 'Dec 2024 - Jul 2025', 'Completed back-end development fundamentals track.', 'school', 3),
  ('Route Academy - Front-End Web Development', 'Training and Certifications', 'Feb 2025 - Present', 'Ongoing front-end web development training.', 'school', 4),
  ('Web Master - Front-End Developer Intern (Remote)', 'Work Experience', 'Jul 2024 - Aug 2024', 'Built responsive UIs with HTML, CSS, JavaScript, and ReactJS. Improved responsiveness and collaborated in agile sprints using Git and GitHub.', 'work', 5),
  ('CodSoft - Front-End Intern (Remote)', 'Work Experience', 'Oct 2024', 'Built reusable React components, improved UI consistency, and applied clean code principles.', 'work', 6);

insert into public.projects (title, description, image_url, live_url, repo_url, "order") values
  ('Fresh Cart', 'Developed a modern e-commerce UI with product listings, routing, and responsive layouts. Tech: Next.js, TypeScript, Tailwind CSS.', '', 'https://fresh-cart-six-kappa.vercel.app', 'https://github.com/Aysha-Kassem/Fresh-Cart', 1),
  ('Exclusive Shopping', 'Built reusable UI components and dynamic user interactions for a shopping interface. Tech: ReactJS, Tailwind CSS.', '', 'https://exclusiveshopping.surge.sh', 'https://github.com/Aysha-Kassem/-Exclusive-Shopping', 2),
  ('Social App', 'Designed a responsive social-media-style interface with clean layout and optimized performance. Tech: ReactJS, Tailwind CSS, Vite.', '', 'https://social-app-coral-alpha.vercel.app', 'https://github.com/Aysha-Kassem/Social-App', 3),
  ('Portfolio Website', 'Created an interactive personal portfolio showcasing projects and technical skills. Tech: ReactJS, Tailwind CSS.', '', 'https://ayshakassem.surge.sh', 'https://github.com/Aysha-Kassem/Aysha-Kassem', 4);
