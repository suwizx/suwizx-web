import About from "./components/About";
import Activities from "./components/Activities";
import Awards from "./components/Awards";
import Experience from "./components/Experience";
import Info from "./components/Info";
import Skill from "./components/Skill";
import Works from "./components/Works";


export default function Home() {
  return (
    <main className="flex max-w-xl w-full flex-col gap-10 p-4 py-20">
      <Info />
			<About />
			<Experience />
			<Skill />
			<Works />
			<Awards />
			<Activities />
    </main>
  );
}
