import About from "../../sections/About";
import { getContentBlocks } from "../../lib/data";

export const metadata = {
  title: "About",
};

export const revalidate = 60;

export default async function Page() {
  const content = await getContentBlocks();
  return <About content={content} />;
}
