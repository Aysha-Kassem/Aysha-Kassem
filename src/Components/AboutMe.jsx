export default function AboutMe({ content = {} }) {
  const title = content.about_title || "About Me.";
  const roleLine =
    content.about_role || "I'm Aysha Kassem and Web Designer & Developer";
  const paragraphOne =
    content.about_paragraph_1 ||
    "Hello! I'm Aysha Kassem, a Computer Engineering student and a passionate Full Stack Web Developer. I love crafting interfaces that feel effortless and are built with clean, maintainable code.";
  const paragraphTwo =
    content.about_paragraph_2 ||
    "I work mainly with HTML5, CSS3, Bootstrap, Tailwind, JavaScript, and React. I collaborate closely with design and backend teams to ship fast, responsive, and elegant products.";
  return (
    <div className="grid gap-4">
      <div>
        <h3 className="font-bold text-3xl text-zinc-900 dark:text-zinc-200">
          {title}
        </h3>
        <h3 className="font-bold flex flex-col lg:flex-row gap-1 text-zinc-600 dark:text-zinc-400">
          {roleLine}
        </h3>
        <hr />
      </div>
      <div className="text-zinc-600 dark:text-zinc-400">
        <div className="text-sm grid gap-3">
          <p>{paragraphOne}</p>
          <p>{paragraphTwo}</p>
        </div>
      </div>
    </div>
  );
}
