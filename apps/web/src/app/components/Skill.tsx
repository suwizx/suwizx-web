import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiOpenjdk,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiReactquery,
  SiSvelte,
  SiFlutter,
  SiTailwindcss,
  SiShadcnui,
  SiFramer,
  SiReacthookform,
  SiHono,
  SiNodedotjs,
  SiBun,
  SiZod,
  SiBetterauth,
  SiPostgresql,
  SiMysql,
  SiSqlite,
  SiCloudflarepages,
  SiRedis,
  SiDrizzle,
  SiPrisma,
  SiLinux,
  SiDocker,
  SiCloudflareworkers,
  SiCloudflare,
  SiMinio,
  SiVercel,
  SiSupabase,
  SiFirebase,
  SiProxmox,
  SiPrometheus,
  SiGrafana,
  SiGit,
  SiGithubactions,
  SiTurborepo,
  SiFigma,
  SiClaude,
  SiGooglegemini,
  type IconType,
} from "@icons-pack/react-simple-icons";
import { SkillBadge } from "@/components/skill-badge";

interface Skill {
  name: string;
  icon?: IconType;
  color?: string;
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
        icon: SiTypescript,
        color: "#3178C6",
        link: "https://www.typescriptlang.org/",
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
        color: "#F7DF1E",
        link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      },
      {
        name: "SQL",
      },
      {
        name: "Python",
        icon: SiPython,
        color: "#3776AB",
        link: "https://www.python.org/",
      },
      {
        name: "Java",
        icon: SiOpenjdk,
        color: "#E76F00",
        link: "https://dev.java/",
      },
      {
        name: "HTML",
        icon: SiHtml5,
        color: "#E34F26",
        link: "https://developer.mozilla.org/en-US/docs/Web/HTML",
      },
      {
        name: "CSS",
        icon: SiCss,
        color: "#663399",
        link: "https://developer.mozilla.org/en-US/docs/Web/CSS",
      },
    ],
  },
  {
    title: "Frontend",
    skills: [
      {
        name: "React",
        icon: SiReact,
        color: "#61DAFB",
        link: "https://react.dev/",
      },
      {
        name: "Next.js",
        icon: SiNextdotjs,
        color: "#000000",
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
        icon: SiReactquery,
        color: "#FF4154",
        link: "https://tanstack.com/query/latest",
      },
      {
        name: "SvelteKit",
        icon: SiSvelte,
        color: "#FF3E00",
        link: "https://kit.svelte.dev/",
      },
      {
        name: "Flutter",
        icon: SiFlutter,
        color: "#02569B",
        link: "https://flutter.dev/",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        color: "#06B6D4",
        link: "https://tailwindcss.com/",
      },
      {
        name: "shadcn/ui",
        icon: SiShadcnui,
        color: "#000000",
        link: "https://ui.shadcn.com/",
      },
      {
        name: "Motion",
        icon: SiFramer,
        color: "#0055FF",
        link: "https://motion.dev/",
      },
      {
        name: "React Hook Form",
        icon: SiReacthookform,
        color: "#EC5990",
        link: "https://react-hook-form.com/",
      },
    ],
  },
  {
    title: "Backend",
    skills: [
      {
        name: "Hono",
        icon: SiHono,
        color: "#E36002",
        link: "https://hono.dev/",
      },
      {
        name: "Elysia",
        link: "https://elysiajs.com/",
      },
      {
        name: "Node.js",
        icon: SiNodedotjs,
        color: "#5FA04E",
        link: "https://nodejs.org/",
      },
      {
        name: "Bun",
        icon: SiBun,
        color: "#FF73A8",
        link: "https://bun.sh/",
      },
      {
        name: "WebSocket",
        link: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",
      },
      {
        name: "Zod",
        icon: SiZod,
        color: "#3E67B1",
        link: "https://zod.dev/",
      },
      {
        name: "Better Auth",
        icon: SiBetterauth,
        color: "#000000",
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
        icon: SiPostgresql,
        color: "#4169E1",
        link: "https://www.postgresql.org/",
      },
      {
        name: "MySQL",
        icon: SiMysql,
        color: "#4479A1",
        link: "https://www.mysql.com/",
      },
      {
        name: "SQLite",
        icon: SiSqlite,
        color: "#0F80CC",
        link: "https://www.sqlite.org/",
      },
      {
        name: "Cloudflare D1",
        icon: SiCloudflarepages,
        color: "#F38020",
        link: "https://developers.cloudflare.com/d1/",
      },
      {
        name: "Redis",
        icon: SiRedis,
        color: "#FF4438",
        link: "https://redis.io/",
      },
      {
        name: "Drizzle ORM",
        icon: SiDrizzle,
        color: "#C5F74F",
        link: "https://orm.drizzle.team/",
      },
      {
        name: "Prisma ORM",
        icon: SiPrisma,
        color: "#2D3748",
        link: "https://www.prisma.io/",
      },
    ],
  },
  {
    title: "Cloud & Infrastructure",
    skills: [
      {
        name: "Linux",
        icon: SiLinux,
        color: "#FCC624",
        link: "https://www.kernel.org/",
      },
      {
        name: "Docker",
        icon: SiDocker,
        color: "#2496ED",
        link: "https://www.docker.com/",
      },
      {
        name: "AWS",
        link: "https://aws.amazon.com/",
      },
      {
        name: "Cloudflare Workers",
        icon: SiCloudflareworkers,
        color: "#F38020",
        link: "https://developers.cloudflare.com/workers/",
      },
      {
        name: "Cloudflare R2",
        icon: SiCloudflarepages,
        color: "#F38020",
        link: "https://developers.cloudflare.com/r2/",
      },
      {
        name: "Cloudflare Tunnel",
        icon: SiCloudflare,
        color: "#F38020",
        link: "https://developers.cloudflare.com/cloudflare-one/",
      },
      {
        name: "MinIO",
        icon: SiMinio,
        color: "#C72E49",
        link: "https://min.io/",
      },
      {
        name: "Vercel",
        icon: SiVercel,
        color: "#000000",
        link: "https://vercel.com/",
      },
      {
        name: "Supabase",
        icon: SiSupabase,
        color: "#3ECF8E",
        link: "https://supabase.com/",
      },
      {
        name: "Firebase",
        icon: SiFirebase,
        color: "#FFCA28",
        link: "https://firebase.google.com/",
      },
      {
        name: "Proxmox VE",
        icon: SiProxmox,
        color: "#E57000",
        link: "https://www.proxmox.com/",
      },
      {
        name: "Prometheus",
        icon: SiPrometheus,
        color: "#E6522C",
        link: "https://prometheus.io/",
      },
      {
        name: "Grafana",
        icon: SiGrafana,
        color: "#F46800",
        link: "https://grafana.com/",
      },
    ],
  },
  {
    title: "Tools",
    skills: [
      {
        name: "Git",
        icon: SiGit,
        color: "#F05032",
        link: "https://git-scm.com/",
      },
      {
        name: "GitHub Actions",
        icon: SiGithubactions,
        color: "#2088FF",
        link: "https://github.com/features/actions",
      },
      {
        name: "Playwright",
        link: "https://playwright.dev/",
      },
      {
        name: "Turborepo",
        icon: SiTurborepo,
        color: "#FF1E56",
        link: "https://turborepo.com/",
      },
      {
        name: "Figma",
        icon: SiFigma,
        color: "#F24E1E",
        link: "https://www.figma.com/",
      },
    ],
  },
  {
    title: "AI Tools",
    skills: [
      {
        name: "Claude Code",
        icon: SiClaude,
        color: "#D97757",
        link: "https://claude.com/product/claude-code",
      },
      {
        name: "Gemini TTS",
        icon: SiGooglegemini,
        color: "#8E75B2",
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
