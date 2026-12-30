import { LogoItem } from "@/components/logo-item";

const awards = [
  {
    logo: "/icons/ywc.ico",
    title: "Young Webmaster Camp 20 (YWC20), Web Programming Major",
    description:
      "Selected top 20 of 273 for the Thai Webmaster Association bootcamp.",
  },
  {
    logo: "/icons/afterklass.webp",
    title: "Top 8 of 151 Teams, Afterklass AI Hackathon Business Camp 6",
    description:
      "Awarded Honorable Mention; co-developed O-Guard, an AI e-learning platform for out-of-school youth.",
  },
];

export default function Awards() {
  return (
    <section className="flex flex-col gap-4 w-full">
      <h2 className="text-2xl font-bold">Awards</h2>
      <ul className="flex flex-col gap-4">
        {awards.map((award) => (
          <LogoItem key={award.title} {...award} />
        ))}
      </ul>
    </section>
  );
}
