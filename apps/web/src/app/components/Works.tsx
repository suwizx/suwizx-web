interface Work {
  title: string;
  featured?: boolean;
  role: string;
  period?: string;
  description: string[];
  tech: string[];
  image?: {
    normal: string;
    small: string;
  };
  links?: string[];
}

import { Tooltip, TooltipContent } from "@/components/ui/tooltip";
import { TechIcon } from "@/components/tech-icon";
import { ShowMore } from "@/components/show-more";
import ProgressiveImage from "@/components/utils/ProgressiveImage";
import { TooltipTrigger } from "@radix-ui/react-tooltip";
import { ArrowUpRight, Link } from "lucide-react";

const works: Work[] = [
  {
    title: "Creasy Photo",
    featured: true,
    role: "Full-stack Developer",
    period: "Jul 2026 – Present",
    description: [
      "Built a photo site for IT@KMITL events, where anyone can browse, search and download albums in Thai or English.",
      "Built face search that finds a person's photos from a selfie. The selfie is analyzed in the browser and never uploaded; only a numeric description of the face is sent to the server for matching.",
    ],
    tech: [
      "SvelteKit",
      "TypeScript",
      "Elysia",
      "Better Auth",
      "Drizzle ORM",
      "Cloudflare D1",
      "Cloudflare R2",
      "Cloudflare Workers",
      "ONNX Runtime Web",
      "Tailwind CSS",
      "Playwright",
    ],
    image: {
      normal: "/works/lossless/creasy-photo.webp",
      small: "/works/lossy/creasy-photo-lossy.jpg",
    },
    links: ["https://photo.creasy.club"],
  },
  {
    title: "Creasy Club Website",
    featured: true,
    role: "Full-stack Developer",
    period: "Jul 2026",
    description: [
      "Website for Creasy Club with member registration, profile management and event coordination.",
      "Built \"Login with Creasy\", an OAuth 2.1 / OpenID Connect service that provides single sign-on for Creasy Event, Photo and File, with PKCE, scoped permissions and user consent.",
      "Built a developer dashboard where club members register their own OAuth apps and API keys, and a Discord bot that verifies members through their linked accounts.",
    ],
    tech: [
      "TanStack Start",
      "Hono",
      "Better Auth",
      "Drizzle ORM",
      "Cloudflare D1",
      "Cloudflare Workers",
      "Tailwind CSS",
      "shadcn/ui",
      "Turborepo",
    ],
    image: {
      normal: "/works/lossless/creasy.png",
      small: "/works/lossy/creasy-lossy.jpg",
    },
    links: ["https://creasy.club"],
  },
  {
    title: "IT·3·Kings 21 Platform",
    featured: true,
    role: "Full-stack Developer",
    period: "Sep 2026 – Present",
    description: [
      "Main developer of the platform for IT·3·Kings, a sports event for IT students from KMUTT, KMUTNB and KMITL, including a staff portal with departments, roles and a shared calendar.",
      "Built athlete registration and review, event tickets with QR check-in, and live match scores and brackets.",
      "Covered the platform with automated tests.",
    ],
    tech: [
      "TanStack Start",
      "Hono",
      "Better Auth",
      "Drizzle ORM",
      "Cloudflare D1",
      "Cloudflare Workers",
      "Tailwind CSS",
      "shadcn/ui",
      "Biome",
    ],
    image: {
      normal: "/works/lossless/it3kings.webp",
      small: "/works/lossy/it3kings-lossy.jpg",
    },
    links: ["https://it3kings.com"],
  },
  {
    title: "IT@KMITL Open House 2026 Opening Game",
    featured: true,
    role: "Full-stack Developer",
    period: "Aug 2026 – Sep 2026",
    description: [
      "Built a five-minute interactive show, used live at the opening ceremony, where the audience joins from their phones and plays one spaceship mission together, in sync with the stage screen.",
      "Built the real-time WebSocket server and an operator console for running the show, load-tested with 300 simulated players and no disconnections.",
      "Produced the show's narration with Gemini text-to-speech, with key scenes advancing when the narration ends.",
      "Built a live Q&A section, also used at the event, where the audience sends questions from their phones and Gemini reads them aloud, with the audio prepared as each question arrives for immediate playback.",
    ],
    tech: [
      "React",
      "TypeScript",
      "Bun",
      "Elysia",
      "WebSocket",
      "PostgreSQL",
      "Drizzle ORM",
      "Docker",
      "Tailwind CSS",
      "Playwright",
      "Gemini TTS",
    ],
    image: {
      normal: "/works/lossless/oph2026.webp",
      small: "/works/lossy/oph2026-lossy.jpg",
    },
  },
  {
    title: "Sairahut 10",
    role: "Full-stack Developer",
    period: "Jul 2025 – Aug 2025",
    description: [
      "Web application for the IT@KMITL Sairahut 10 activity, built in a monorepo with shared validation schemas and types.",
      "Built the QR code collection game, the quest system and most of the final-phase pages, including APIs for quests and point transfers.",
      "Led the response to two attacks on the live site. Set up Nginx rate limiting against a DDoS that the attacker routed through Cloudflare Workers, which ruled out blocking by IP address, and added sign-in checks to file uploads, with alerts on further attempts.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "tRPC",
      "Better Auth",
      "PostgreSQL",
      "Drizzle ORM",
      "Zod",
      "Turborepo",
      "Docker",
      "Nginx",
    ],
    image: {
      normal: "/works/lossless/sairahut.webp",
      small: "/works/lossy/sairahut-lossy.jpg",
    },
  },
  {
    title: "Eventide",
    role: "Full-stack Developer (Course Project)",
    period: "Sep 2026 – Oct 2026",
    description: [
      "Built an event ticketing site with a team for a Cloud Computing course, as a first hands-on microservices project rather than a production-grade service.",
      "Led development of the auth, event, registration and payment services, with timed seat holds, QR tickets and Stripe checkout.",
      "Helped run it on Kubernetes (Amazon EKS), then load-tested it with read traffic at up to 800 requests per second to study autoscaling, bottlenecks and running costs; 99.93% of 393,524 requests succeeded.",
    ],
    tech: [
      "TypeScript",
      "Bun",
      "Elysia",
      "React",
      "TanStack Router",
      "PostgreSQL",
      "Drizzle ORM",
      "Redis",
      "Stripe",
      "Docker",
      "Kubernetes",
      "Helm",
      "Terraform",
      "AWS",
    ],
    image: {
      normal: "/works/lossless/eventide.webp",
      small: "/works/lossy/eventide-lossy.jpg",
    },
  },
  {
    title: "IT Camp 22 Website",
    role: "Full-stack Developer",
    period: "Dec 2025 – May 2026",
    description: [
      "Camp website and registration system on a Hono API with Cloudflare D1, shipped as an installable PWA in a Turborepo monorepo with a separate staff operations app.",
      "Main developer of the website: built the multi-step registration form, the application API and the back office for reviewing applications and payments and managing staff accounts.",
      "Independently built a staff portal and a Discord bot that verifies staff members and checks voice-channel attendance by department.",
    ],
    tech: [
      "Next.js",
      "Hono",
      "Drizzle ORM",
      "Cloudflare D1",
      "Cloudflare R2",
      "Better Auth",
      "Cloudflare Workers",
      "Tailwind CSS",
      "GSAP",
      "Turborepo",
      "Biome",
    ],
    image: {
      normal: "/works/lossless/itcamp22.webp",
      small: "/works/lossy/itcamp22-lossy.jpg",
    },
  },
  {
    title: "ToBeIT 68 Website",
    role: "Full-stack Developer",
    period: "Sep 2024 – Nov 2024",
    description: [
      "Official camp website for IT@KMITL that handled 1,285 registrations, with participant registration, a learning management system and a project submission portal.",
      "As part of the development team, built Google sign-in, the API for the first registration step, and the project submission feature from database schema to UI. Also developed the participant profile and quiz interfaces.",
    ],
    tech: [
      "Next.js",
      "Hono",
      "Cloudflare Workers",
      "Cloudflare D1",
      "Cloudflare R2",
      "Drizzle ORM",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    image: {
      normal: "/works/lossless/tobe.png",
      small: "/works/lossy/tobe-lossy.jpg",
    },
  },
  {
    title: "Home Lab",
    role: "Networking & Infrastructure (Personal Project)",
    description: [
      "Run a home server on Proxmox VE, with an Ubuntu virtual machine hosting Docker and system services.",
      "Set up a private network behind a dedicated router with NAT, DHCP and AdGuard Home as the local DNS server.",
      "Set up remote access through Cloudflare Tunnel, with SSH protected by Cloudflare Access.",
      "Monitor the server, virtual machine and containers with Prometheus and Grafana.",
      "Self-host Hermes Agent, an open-source AI agent connected to Telegram and Discord, and automate checks for network anomalies and service updates with it.",
    ],
    tech: [
      "Proxmox VE",
      "Ubuntu Server",
      "Docker",
      "AdGuard Home",
      "Cloudflare Tunnel",
      "Cloudflare Zero Trust",
      "Prometheus",
      "Grafana",
      "Hermes Agent",
    ],
    image: {
      normal: "/works/lossless/homelab.webp",
      small: "/works/lossy/homelab-lossy.jpg",
    },
  },
  {
    title: "IT@KMITL Open House 2025 Website",
    role: "Frontend Developer",
    period: "Sep 2025 – Nov 2025",
    description: [
      "Official open house site serving 1,926 accounts, with booth voting and a digital stamp collection feature for reward redemption.",
      "Focused on the frontend UI: built responsive schedule, program, activity, contact and voting pages, and added animations and an image gallery to the landing page.",
    ],
    tech: [
      "React",
      "TanStack Router",
      "TanStack Query",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Motion",
    ],
    image: {
      normal: "/works/lossless/oph.png",
      small: "/works/lossy/oph-lossy.jpg",
    },
  },
  {
    title: "Pre-Programming 68 Website",
    role: "Full-stack Developer",
    period: "Jan 2025 – Jun 2025",
    description: [
      "Activity information, participant registration and learning resources for the IT@KMITL freshman programming bootcamp.",
      "Built Google and Discord sign-in, and the IT student shop with ordering and payment-slip upload.",
      "Independently built the back office for registrations and shop orders.",
    ],
    tech: [
      "Next.js",
      "Hono",
      "Drizzle ORM",
      "Cloudflare D1",
      "Cloudflare Workers",
      "Motion",
      "Tailwind CSS",
    ],
    image: {
      normal: "/works/lossless/prepro.png",
      small: "/works/lossy/prepro-lossy.jpg",
    },
    links: ["https://prepro.it.kmitl.ac.th"],
  },
  {
    title: "Tewport",
    role: "Full-stack Developer",
    period: "Oct 2026 – Dec 2026",
    description: [
      "Built the staff registration system for Tewport, a student-run activity where seniors review high school students' portfolios for IT@KMITL applications.",
      "Built the booking website with a teammate, including portfolio upload and a queue shared with the team's Discord bot.",
      "Created the brand guideline, logo files and event posters.",
    ],
    tech: [
      "React",
      "TanStack Router",
      "Elysia",
      "Better Auth",
      "Drizzle ORM",
      "Cloudflare Workers",
      "Cloudflare D1",
      "Cloudflare R2",
      "Tailwind CSS",
    ],
    image: {
      normal: "/works/lossless/tewport.webp",
      small: "/works/lossy/tewport-lossy.jpg",
    },
    links: ["https://tewport.creasy.club"],
  },
  {
    title: "IT Camp 21 Website",
    role: "Full-stack Developer",
    period: "Mar 2025 – May 2025",
    description: [
      "Camp website providing event details, schedules and activities, which handled 2,230 registrations.",
      "Built the responsive multi-step registration form interface and the initial API for campers to confirm their place.",
    ],
    tech: [
      "Next.js",
      "PostgreSQL",
      "Prisma ORM",
      "NextAuth",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    image: {
      normal: "/works/lossless/itc.png",
      small: "/works/lossy/itc-lossy.jpg",
    },
  },
  {
    title: "Webmaster Camp Web Apps (JWC14, YWC21)",
    role: "Developer",
    period: "Mar 2026 – Apr 2026 (JWC14) · Dec 2026 (YWC21)",
    description: [
      "Built the question flow and first result page of the JWC14 quiz, which matches students with one of four camp majors (content, design, programming or marketing) and exports the result as a shareable image.",
      "Built two web apps used live on stage at YWC21: a full-screen countdown timer and a wheel that reveals the presentation order of 10 houses. Both work offline as PWAs.",
    ],
    tech: [
      "TypeScript",
      "React",
      "TanStack Start",
      "Vite",
      "Tailwind CSS",
      "Motion",
      "PWA",
      "Cloudflare Workers",
      "Cloudflare Pages",
    ],
    image: {
      normal: "/works/lossless/ywc21.webp",
      small: "/works/lossy/ywc21-lossy.jpg",
    },
    links: ["https://present21.ywc.in.th", "https://countdown21.ywc.in.th"],
  },
  {
    title: "ITGG2024 Website",
    role: "Full-stack Developer",
    description: [
      "A website for InfoTech Gate Game 2024 by IT@KMITL, providing event details, schedules, and activities.",
    ],
    tech: [
      "Next.js",
      "Tailwind CSS",
      "GSAP",
    ],
    image: {
      normal: "/works/lossless/itgg.png",
      small: "/works/lossy/itgg-lossy.jpg",
    },
  },
];

const featuredWorks = works.filter((work) => work.featured);
const otherWorks = works.filter((work) => !work.featured);

function WorkCard({ work }: { work: Work }) {
  const summary = work.description.slice(0, 1);
  const details = work.description.slice(1);
  return (
    <div className="flex flex-col gap-4">
      {work.image && (
        <ProgressiveImage
          normal={work.image.normal}
          small={work.image.small}
          alt={work.title}
        />
      )}
      <div>
        <h3 className="font-semibold text-xl uppercase">{work.title}</h3>
        <p className="text-sm text-primary uppercase font-mono">
          {work.role}
        </p>
        {work.period && (
          <p className="text-sm text-muted-foreground">{work.period}</p>
        )}
      </div>
      <ul className="list-disc pl-5 flex flex-col gap-1">
        {summary.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {details.length > 0 && (
        <ShowMore more="More details" less="Less details" className="text-sm">
          <ul className="list-disc pl-5 pt-2 flex flex-col gap-1 text-base">
            {details.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </ShowMore>
      )}
      <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
        {work.tech.map((name) => (
          <li key={name} className="flex items-center gap-1">
            <TechIcon name={name} /> {name}
          </li>
        ))}
      </ul>
      {work.links?.map((link) => (
        <Tooltip key={link}>
          <TooltipTrigger asChild>
            <a
              href={link}
              className="underline hover:text-primary font-medium flex items-center gap-1 w-fit"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.split("://")[1]} <ArrowUpRight size={"1.2em"} />
            </a>
          </TooltipTrigger>
          <TooltipContent className="flex items-center gap-1">
            Visit Website
            <Link size={"1em"} />
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

export default function Works() {
  return (
    <section className="flex flex-col gap-10 w-full">
      <h2 className="text-2xl font-bold -mb-4">Works</h2>
      {featuredWorks.map((work) => (
        <WorkCard key={work.title} work={work} />
      ))}
      <ShowMore
        more={`Show ${otherWorks.length} more works`}
        less="Show fewer works"
      >
        <div className="flex flex-col gap-10 pt-10">
          {otherWorks.map((work) => (
            <WorkCard key={work.title} work={work} />
          ))}
        </div>
      </ShowMore>
    </section>
  );
}
