import AboutMe from "../Components/AboutMe";
import Education from "../Components/Education";
import JourneyTimeline from "../Components/JourneyTimeline";
import Skills from "../Components/Skills";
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
      <div className="grid gap-10">
        <AboutMe content={content} />
        <JourneyTimeline items={education} />
        <Education items={education} limit={3} showViewAll variant="compact" />
      </div>
      <div className="grid gap-10">
        <Skills skills={skills} />
        <Services services={services} />
      </div>
    </div>
  );
}
