import Projectes from "../../sections/Projectes";

export const metadata = {
  title: "Projects",
};

export const revalidate = 60;

export default function Page() {
  return <Projectes />;
}
