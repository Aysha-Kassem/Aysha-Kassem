import Header from "../Components/Header";
import About from "./About";
import Contact from "./Contact";
import Projectes from "./Projectes";
import PostsPreview from "./PostsPreview";
import { getContentBlocks } from "../lib/data";
import AdminPanel from "./AdminPanel";

export default async function Home() {
  const content = await getContentBlocks();

  return (
    <div className="grid gap-20">
      <Header content={content} />
      <hr />
      <About content={content} />
      <hr />
      <Projectes />
      <hr />
      <PostsPreview />
      <hr />
      <Contact content={content} />
      <AdminPanel />
    </div>
  );
}
