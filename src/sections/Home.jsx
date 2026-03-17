import Header from "../Components/Header";
import About from "./About";
import Contact from "./Contact";
import Projectes from "./Projectes";
import PostsPreview from "./PostsPreview";
import Highlights from "./Highlights";
import { getContentBlocks } from "../lib/data";

export default async function Home() {
  const content = await getContentBlocks();

  return (
    <div className="grid gap-20">
      <Header content={content} />
      <Highlights content={content} />
      <div className="h-px w-full bg-[var(--border)]" />
      <About content={content} />
      <div className="h-px w-full bg-[var(--border)]" />
      <Projectes limit={4} showViewAll showOnHomeOnly />
      <div className="h-px w-full bg-[var(--border)]" />
      <PostsPreview />
      <div className="h-px w-full bg-[var(--border)]" />
      <Contact content={content} />
    </div>
  );
}
