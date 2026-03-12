// ICON
import { GoProjectSymlink } from "react-icons/go";
import { FaGithub } from "react-icons/fa";
import { IoMdEye } from "react-icons/io";

// IMG
import protofolio from "../assets/imgs/protofolio.png";
import Solar from "../assets/imgs/Solar-Community.png";
import Exclusive from "../assets/imgs/Exclusive-Shopping.png";
import Shopping from "../assets/imgs/Shopping Chart.png";
import Image from "next/image";

export default function Projectes() {
  const projects = [
    {
      id: 1,
      name: "My portfolio",
      description:
        "Website about my portfolio. Built with HTML, Tailwind CSS, and ReactJS.",
      image: protofolio,
      liveUrl: "",
      repoUrl: "https://github.com/Aysha-Kassem/Aisha-Portfolio",
    },
    {
      id: 2,
      name: "Solar Community",
      description:
        "Website about solar community. Built with HTML, CSS, and JavaScript.",
      image: Solar,
      liveUrl: "https://aysha-kassem.github.io/Solar-Community/",
      repoUrl: "https://github.com/Aysha-Kassem/Solar-Community",
    },
    {
      id: 3,
      name: "Exclusive Shopping",
      description:
        "Shopping cart website built with HTML, Tailwind CSS, and ReactJS.",
      image: Exclusive,
      liveUrl: "https://ExclusiveShopping.surge.sh",
      repoUrl: "https://github.com/Aysha-Kassem/-Exclusive-Shopping",
    },
    {
      id: 4,
      name: "Shopping Chart",
      description:
        "Shopping cart website built with HTML, CSS, and JavaScript.",
      image: Shopping,
      liveUrl: "https://aysha-kassem.github.io/ShoppingChart/",
      repoUrl: "https://github.com/Aysha-Kassem/ShoppingChart",
    },
  ];

  return (
    <div className="grid justify-center gap-5">
      <div className="space-y-2">
        <h1 className="font-bold text-3xl text-zinc-900 dark:text-zinc-200">
          <div className="flex items-center gap-2">
            Web Projects<GoProjectSymlink />
          </div>
          <hr />
        </h1>
        <h5 className="text-zinc-700 dark:text-zinc-300 text-sm">
          Exploring the world of projects. <br /> This is just a glimpse of what
          l bring to the table. Stay tuned for a wave of innovation about to
          unfold!
        </h5>
      </div>
      <div className="flex flex-wrap justify-center items-center gap-5">
        {projects.map((project) => (
          <div
            key={project.id}
            className="text-center shadow-lg dark:shadow-zinc-400 w-64 relative group overflow-hidden"
          >
            <div className="relative w-64 aspect-[4/3]">
              <Image
                src={project.image}
                alt={`${project.name} preview`}
                fill
                sizes="256px"
                className="object-cover transition duration-300 ease-in-out"
              />
            </div>
            <div className="absolute left-0 right-0 bottom-0 top-0 p-5 bg-zinc-900 bg-opacity-85 dark:bg-zinc-200 dark:bg-opacity-90 text-white dark:text-black grid items-center opacity-0 group-hover:opacity-100 transition">
              <div className="basis-9/12 space-y-2">
                <h6 className="font-bold text-[10px]">
                  Project Name: {project.name}.
                </h6>
                <p className="text-[8px]">{project.description}</p>
              </div>
              <div className="flex gap-5 justify-center items-center">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.name}`}
                  >
                    <IoMdEye />
                  </a>
                ) : null}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.name} on GitHub`}
                >
                  <FaGithub />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      <h5 className="text-zinc-700 dark:text-zinc-300 text-sm flex justify-center items-center flex-col md:flex-row md:gap-3">
        <div className="inline text-center">
          I'm a collaborative team player, comfortable with GitHub{" "}
          <FaGithub className="inline" />.
        </div>
        <a
          href="https://github.com/Aysha-Kassem"
          target="_blank"
          rel="noreferrer"
          className="font-bold border-b-2 border-black"
        >
          Explore my projects for yourself.
        </a>
      </h5>
    </div>
  );
}
