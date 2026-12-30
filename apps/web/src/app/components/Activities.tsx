import { ShowMore } from "@/components/show-more";

interface Activity {
  title: string;
  description: string;
}

const activities: Activity[] = [
  {
    title: "Co-founder & Core Team, Creasy Club, IT@KMITL",
    description:
      "Co-founded a student-led technology community and launched the club's platform suite.",
  },
  {
    title: "Founder, Tewport",
    description:
      "Founded a student-run activity where seniors help high school students prepare portfolios for IT@KMITL; coordinated the team, ran its PR, reviewed portfolios as a tutor and built most of its systems.",
  },
  {
    title: "Vice Head, Pre-Programming 68",
    description:
      "Helped run the freshman programming bootcamp as its central coordinator and oversaw its tech work; ran readiness checks and resolved on-site issues.",
  },
  {
    title: "Head of Tech, IT·3·Kings 21",
    description:
      "Lead the tech work for an event run by three universities; manage event data with the registration team, answer website policy questions, and plan data access so every university's sports team sees the same information, even with KMITL as host.",
  },
  {
    title: "Head of Tech, IT Camp 22",
    description:
      "Took briefs from other teams, mainly art and registration, and discussed better options with them before building; tracked the overall work against deadlines.",
  },
  {
    title: "Head of Tech, Sairahut 10",
    description:
      "Managed the project from game design with the activities team to wireframes for the art team.",
  },
  {
    title: "Teaching Assistant, Fundamental Web Programming, IT@KMITL",
    description:
      "Answered students' questions during lectures.",
  },
  {
    title: "Teaching Assistant, IT Camp 22",
    description:
      "Taught campers to integrate Firebase into their final camp project and mentored an assigned group throughout.",
  },
  {
    title: "Co-founder & Speaker, ShareIT — Creasy Club",
    description:
      "Co-founded a tech talk event for sharing IT knowledge; helped find speakers, coordinated the event, prepared the venue and gave a talk on WordPress Headless CMS.",
  },
  {
    title: "Teaching Assistant, IT@KMITL Open House Web Development Competition",
    description:
      "Served as technical staff for the competition, supervising event flow and evaluating participants' JavaScript and Express.js projects.",
  },
  {
    title: "Hackathon Mentor, ToBeIT 70, IT@KMITL",
    description:
      "Held open consultations for teams seeking advice on their hackathon projects.",
  },
  {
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
        <li key={activity.title}>
          <h3 className="font-semibold">{activity.title}</h3>
          <p>{activity.description}</p>
        </li>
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
