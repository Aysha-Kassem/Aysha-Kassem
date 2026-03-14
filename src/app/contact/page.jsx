import Contact from "../../sections/Contact";
import { getContentBlocks } from "../../lib/data";

export const metadata = {
  title: "Contact",
};

export default async function Page() {
  const content = await getContentBlocks();
  return <Contact content={content} />;
}
