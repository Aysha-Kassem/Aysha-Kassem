import AboutMe from "../Components/AboutMe";
import Education from "../Components/Education";
import Skills from "../Components/Skills";
import Social from "../Components/Social";
import Services from "../Components/Services";
import { getEducation, getServices, getSkills } from "../lib/data";

export default async function About({ content = {} }) {
  const [skills, services, education] = await Promise.all([
    getSkills(),
    getServices(),
    getEducation(),
  ]);

  return (
    <div className="grid gap-16">
      <div className="grid justify-start items-start gap-16 md:grid-cols-2">
        <AboutMe content={content} />
        <Education items={education} />
        <Skills skills={skills} />
        <Services services={services} />
      </div>
      <Social />
    </div>
  );
}
