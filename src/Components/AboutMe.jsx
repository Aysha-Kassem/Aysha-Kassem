export default function AboutMe() {
  return (
    <div className="grid gap-4">
      <div>
        <h3 className="font-bold text-3xl text-zinc-900 dark:text-zinc-200">
          About Me.
        </h3>
        <h3 className="font-bold flex flex-col lg:flex-row gap-1 text-zinc-600 dark:text-zinc-400">
          I'm Aysha Kassem and{" "}
          <div className="text-zinc-800 dark:text-zinc-300">
            Web Designer & Developer
          </div>
        </h3>
        <hr />
      </div>
      <div className="text-zinc-600 dark:text-zinc-400">
        <div className="text-sm grid gap-3">
          <p className="md:pr-3">
            Hello! I'm Aysha Kassem, I'm Computer Engneering, a passionate and
            creative <strong>Full Stack Web Developer</strong>{" "}
            <span className="hidden">Full Stack</span>. I thrive on finding
            innovative solutions to enhance user experiences and improve the
            quality of digital interfaces. <br /> With my extensive experience
            in front-end <span className="hidden">and back-end</span>
            development, I specialize in translating creative designs into
            realistic and effective user experiences. I collaborate closely with
            UI UX designers <span>and Back-End</span> development teams to
            ensure seamless integration and outstanding performance.
          </p>
          <p className="md:pr-3">
            I possess strong skills in modern web technologies such as{" "}
            <strong>HTML5, CSS3, bootstrap, tailwaind, and JavaScript</strong>,
            and have broad experience with popular frameworks like{" "}
            <strong>ReactJS</strong>
            <span className="hidden">,In the back-end my experience ?????</span>
            . I adhere to a clean coding style, ensuring optimal performance and
            responsiveness in applications.
          </p>
        </div>
      </div>
    </div>
  );
}
