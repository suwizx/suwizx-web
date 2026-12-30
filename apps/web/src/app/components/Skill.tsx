import { SkillBadge } from "@/components/skill-badge";

interface Skill {
  name: string;
  link?: string;
}

interface SkillGroup {
  title: string;
  skills: Skill[];
}

const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: [
      {
        name: "TypeScript",
        link: "https://www.typescriptlang.org/",
      },
      {
        name: "JavaScript",
        link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      },
      {
        name: "SQL",
      },
      {
        name: "Python",
        link: "https://www.python.org/",
      },
      {
        name: "Java",
        link: "https://dev.java/",
      },
      {
        name: "HTML",
        link: "https://developer.mozilla.org/en-US/docs/Web/HTML",
      },
      {
        name: "CSS",
        link: "https://developer.mozilla.org/en-US/docs/Web/CSS",
      },
    ],
  },
  {
    title: "Frontend",
    skills: [
      {
        name: "React",
        link: "https://react.dev/",
      },
      {
        name: "Next.js",
        link: "https://nextjs.org/",
      },
      {
        name: "TanStack Start",
        link: "https://tanstack.com/start/latest",
      },
      {
        name: "TanStack Router",
        link: "https://tanstack.com/router/latest",
      },
      {
        name: "TanStack Query",
        link: "https://tanstack.com/query/latest",
      },
      {
        name: "SvelteKit",
        link: "https://kit.svelte.dev/",
      },
      {
        name: "Flutter",
        link: "https://flutter.dev/",
      },
      {
        name: "Tailwind CSS",
        link: "https://tailwindcss.com/",
      },
      {
        name: "shadcn/ui",
        link: "https://ui.shadcn.com/",
      },
      {
        name: "Motion",
        link: "https://motion.dev/",
      },
      {
        name: "React Hook Form",
        link: "https://react-hook-form.com/",
      },
    ],
  },
  {
    title: "Backend",
    skills: [
      {
        name: "Hono",
        link: "https://hono.dev/",
      },
      {
        name: "Elysia",
        link: "https://elysiajs.com/",
      },
      {
        name: "Node.js",
        link: "https://nodejs.org/",
      },
      {
        name: "Bun",
        link: "https://bun.sh/",
      },
      {
        name: "WebSocket",
        link: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",
      },
      {
        name: "Zod",
        link: "https://zod.dev/",
      },
      {
        name: "Better Auth",
        link: "https://www.better-auth.com/",
      },
      {
        name: "REST APIs",
      },
    ],
  },
  {
    title: "Databases & ORM",
    skills: [
      {
        name: "PostgreSQL",
        link: "https://www.postgresql.org/",
      },
      {
        name: "MySQL",
        link: "https://www.mysql.com/",
      },
      {
        name: "SQLite",
        link: "https://www.sqlite.org/",
      },
      {
        name: "Cloudflare D1",
        link: "https://developers.cloudflare.com/d1/",
      },
      {
        name: "Redis",
        link: "https://redis.io/",
      },
      {
        name: "Drizzle ORM",
        link: "https://orm.drizzle.team/",
      },
      {
        name: "Prisma ORM",
        link: "https://www.prisma.io/",
      },
    ],
  },
  {
    title: "Cloud & Infrastructure",
    skills: [
      {
        name: "Linux",
        link: "https://www.kernel.org/",
      },
      {
        name: "Docker",
        link: "https://www.docker.com/",
      },
      {
        name: "AWS",
        link: "https://aws.amazon.com/",
      },
      {
        name: "Cloudflare Workers",
        link: "https://developers.cloudflare.com/workers/",
      },
      {
        name: "Cloudflare R2",
        link: "https://developers.cloudflare.com/r2/",
      },
      {
        name: "Cloudflare Tunnel",
        link: "https://developers.cloudflare.com/cloudflare-one/",
      },
      {
        name: "MinIO",
        link: "https://min.io/",
      },
      {
        name: "Vercel",
        link: "https://vercel.com/",
      },
      {
        name: "Supabase",
        link: "https://supabase.com/",
      },
      {
        name: "Firebase",
        link: "https://firebase.google.com/",
      },
      {
        name: "Proxmox VE",
        link: "https://www.proxmox.com/",
      },
      {
        name: "Prometheus",
        link: "https://prometheus.io/",
      },
      {
        name: "Grafana",
        link: "https://grafana.com/",
      },
    ],
  },
  {
    title: "Tools",
    skills: [
      {
        name: "Git",
        link: "https://git-scm.com/",
      },
      {
        name: "GitHub Actions",
        link: "https://github.com/features/actions",
      },
      {
        name: "Playwright",
        link: "https://playwright.dev/",
      },
      {
        name: "Turborepo",
        link: "https://turborepo.com/",
      },
      {
        name: "Figma",
        link: "https://www.figma.com/",
      },
    ],
  },
  {
    title: "AI Tools",
    skills: [
      {
        name: "Claude Code",
        link: "https://claude.com/product/claude-code",
      },
      {
        name: "Gemini TTS",
        link: "https://ai.google.dev/gemini-api/docs/speech-generation",
      },
      {
        name: "Hermes Agent",
      },
    ],
  },
];

export default function Skill() {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold">Technical Skills</h2>
      {skillGroups.map((group) => (
        <div key={group.title} className="flex flex-col gap-2">
          <h3 className="text-xl font-medium">{group.title}</h3>
          <div className="flex flex-wrap gap-2">
            {group.skills.map((skill) => (
              <SkillBadge key={skill.name} {...skill} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
