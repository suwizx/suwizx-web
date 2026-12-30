import { LogoItem } from "@/components/logo-item";
import { ShowMore } from "@/components/show-more";

interface Activity {
  logo: string;
  title: string;
  description: string;
}

const activities: Activity[] = [
  {
    logo: "/icons/creasy.svg",
    title: "Co-founder & Core Team, Creasy Club, IT@KMITL",
    description:
      "Co-founded a student-led technology community and launched the club's platform suite.",
  },
  {
    logo: "/icons/tewport.svg",
    title: "Founder, Tewport",
    description:
      "Founded a student-run activity where seniors help high school students prepare portfolios for IT@KMITL; coordinated the team, ran its PR, reviewed portfolios as a tutor and built most of its systems.",
  },
  {
    logo: "/icons/prepro.webp",
    title: "Vice Head, Pre-Programming 68",
    description:
      "Helped run the freshman programming bootcamp as its central coordinator and oversaw its tech work; ran readiness checks and resolved on-site issues.",
  },
  {
    logo: "/icons/it3k.svg",
    title: "Head of Tech, IT·3·Kings 21",
    description:
      "Lead the tech work for an event run by three universities; manage event data with the registration team, answer website policy questions, and plan data access so every university's sports team sees the same information, even with KMITL as host.",
  },
  {
    logo: "/icons/itcamp22.webp",
    title: "Head of Tech, IT Camp 22",
    description:
      "Took briefs from other teams, mainly art and registration, and discussed better options with them before building; tracked the overall work against deadlines.",
  },
  {
    logo: "/icons/sairahut.webp",
    title: "Head of Tech, Sairahut 10",
    description:
      "Managed the project from game design with the activities team to wireframes for the art team.",
  },
  {
    logo: "/icons/itkmitl.svg",
    title: "Teaching Assistant, Fundamental Web Programming, IT@KMITL",
    description:
      "Answered students' questions during lectures.",
  },
  {
    logo: "/icons/itcamp22.webp",
    title: "Teaching Assistant, IT Camp 22",
    description:
      "Taught campers to integrate Firebase into their final camp project and mentored an assigned group throughout.",
  },
  {
    logo: "/icons/creasy.svg",
    title: "Co-founder & Speaker, ShareIT — Creasy Club",
    description:
      "Co-founded a tech talk event for sharing IT knowledge; helped find speakers, coordinated the event, prepared the venue and gave a talk on WordPress Headless CMS.",
  },
  {
    logo: "/icons/oph.jpg",
    title: "Teaching Assistant, IT@KMITL Open House Web Development Competition",
    description:
      "Served as technical staff for the competition, supervising event flow and evaluating participants' JavaScript and Express.js projects.",
  },
  {
    logo: "/icons/tobe70.webp",
    title: "Hackathon Mentor, ToBeIT 70, IT@KMITL",
    description:
      "Held open consultations for teams seeking advice on their hackathon projects.",
  },
  {
    logo: "/icons/tobe.jpg",
    title: "Staff, ToBeIT 68, IT@KMITL",
    description:
      "Hackathon Supervisor and House Mentor; helped teams find gaps in their projects through questions, then refine their work.",
  },
];

const FEATURED_COUNT = 4;

function ActivityList({ items }: { items: Activity[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {items.map((activity) => (
        <LogoItem key={activity.title} {...activity} />
      ))}
    </ul>
  );
}

export default function Activities() {
  const others = activities.slice(FEATURED_COUNT);
  return (
    <section className="flex flex-col gap-4 w-full">
      <h2 className="text-2xl font-bold">Leadership &amp; Activities</h2>
      <ActivityList items={activities.slice(0, FEATURED_COUNT)} />
      <ShowMore
        more={`Show ${others.length} more activities`}
        less="Show fewer activities"
      >
        <div className="pt-4">
          <ActivityList items={others} />
        </div>
      </ShowMore>
    </section>
  );
}
