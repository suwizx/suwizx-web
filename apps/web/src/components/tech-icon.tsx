import {
  SiAdguard,
  SiBetterauth,
  SiBiome,
  SiBun,
  SiClaude,
  SiCloudflare,
  SiCloudflarepages,
  SiCloudflareworkers,
  SiCss,
  SiDocker,
  SiDrizzle,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiFramer,
  SiGit,
  SiGithubactions,
  SiGooglegemini,
  SiGrafana,
  SiGsap,
  SiHelm,
  SiHono,
  SiHtml5,
  SiJavascript,
  SiKubernetes,
  SiLinux,
  SiMinio,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiOnnx,
  SiOpenjdk,
  SiPostgresql,
  SiPrisma,
  SiPrometheus,
  SiProxmox,
  SiPwa,
  SiPython,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiRedis,
  SiShadcnui,
  SiSqlite,
  SiStripe,
  SiSupabase,
  SiSvelte,
  SiTailwindcss,
  SiTerraform,
  SiTrpc,
  SiTurborepo,
  SiTypescript,
  SiUbuntu,
  SiVercel,
  SiVite,
  SiZod,
  type IconType,
} from "@icons-pack/react-simple-icons";
import {
  Cable,
  Database,
  KeyRound,
  Webhook,
  type LucideIcon,
} from "lucide-react";

type TechIconEntry =
  // No color means the icon follows the text color, for logos too dark to see in dark mode
  | { icon: IconType | LucideIcon; color?: string }
  // Logos missing from Simple Icons. `mono` marks black artwork that is inverted in dark mode
  | { src: string; mono?: boolean };

const techIcons: Record<string, TechIconEntry> = {
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  Python: { icon: SiPython, color: "#3776AB" },
  Java: { icon: SiOpenjdk, color: "#E76F00" },
  HTML: { icon: SiHtml5, color: "#E34F26" },
  CSS: { icon: SiCss, color: "#663399" },
  React: { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs },
  "TanStack Query": { icon: SiReactquery, color: "#FF4154" },
  SvelteKit: { icon: SiSvelte, color: "#FF3E00" },
  Flutter: { icon: SiFlutter, color: "#02569B" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "shadcn/ui": { icon: SiShadcnui },
  Motion: { icon: SiFramer, color: "#0055FF" },
  "React Hook Form": { icon: SiReacthookform, color: "#EC5990" },
  Hono: { icon: SiHono, color: "#E36002" },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  Bun: { icon: SiBun, color: "#FF73A8" },
  Zod: { icon: SiZod, color: "#3E67B1" },
  "Better Auth": { icon: SiBetterauth },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  MySQL: { icon: SiMysql, color: "#4479A1" },
  SQLite: { icon: SiSqlite, color: "#0F80CC" },
  "Cloudflare D1": { icon: SiCloudflarepages, color: "#F38020" },
  Redis: { icon: SiRedis, color: "#FF4438" },
  "Drizzle ORM": { icon: SiDrizzle, color: "#C5F74F" },
  "Prisma ORM": { icon: SiPrisma },
  Linux: { icon: SiLinux, color: "#FCC624" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  "Cloudflare Workers": { icon: SiCloudflareworkers, color: "#F38020" },
  "Cloudflare R2": { icon: SiCloudflarepages, color: "#F38020" },
  "Cloudflare Tunnel": { icon: SiCloudflare, color: "#F38020" },
  MinIO: { icon: SiMinio, color: "#C72E49" },
  Vercel: { icon: SiVercel },
  Supabase: { icon: SiSupabase, color: "#3ECF8E" },
  Firebase: { icon: SiFirebase, color: "#FFCA28" },
  "Proxmox VE": { icon: SiProxmox, color: "#E57000" },
  Prometheus: { icon: SiPrometheus, color: "#E6522C" },
  Grafana: { icon: SiGrafana, color: "#F46800" },
  Git: { icon: SiGit, color: "#F05032" },
  "GitHub Actions": { icon: SiGithubactions, color: "#2088FF" },
  Turborepo: { icon: SiTurborepo, color: "#FF1E56" },
  Figma: { icon: SiFigma, color: "#F24E1E" },
  "Claude Code": { icon: SiClaude, color: "#D97757" },
  "Gemini TTS": { icon: SiGooglegemini, color: "#8E75B2" },
  "AdGuard Home": { icon: SiAdguard, color: "#68BC71" },
  Biome: { icon: SiBiome, color: "#60A5FA" },
  "Cloudflare Pages": { icon: SiCloudflarepages, color: "#F38020" },
  "Cloudflare Zero Trust": { icon: SiCloudflare, color: "#F38020" },
  GSAP: { icon: SiGsap, color: "#0AE448" },
  Helm: { icon: SiHelm },
  Kubernetes: { icon: SiKubernetes, color: "#326CE5" },
  Nginx: { icon: SiNginx, color: "#009639" },
  "ONNX Runtime Web": { icon: SiOnnx },
  PWA: { icon: SiPwa, color: "#5A0FC8" },
  Stripe: { icon: SiStripe, color: "#635BFF" },
  Terraform: { icon: SiTerraform, color: "#844FBA" },
  "Ubuntu Server": { icon: SiUbuntu, color: "#E95420" },
  Vite: { icon: SiVite, color: "#646CFF" },
  tRPC: { icon: SiTrpc, color: "#2596BE" },
  SQL: { icon: Database },
  "REST APIs": { icon: Webhook },
  WebSocket: { icon: Cable },
  NextAuth: { icon: KeyRound },
  "TanStack Start": { src: "/icons/tech/tanstack.svg", mono: true },
  "TanStack Router": { src: "/icons/tech/tanstack.svg", mono: true },
  Elysia: { src: "/icons/tech/elysiajs.svg" },
  AWS: { src: "/icons/tech/aws.svg", mono: true },
  Playwright: { src: "/icons/tech/playwright.svg" },
  "Hermes Agent": { src: "/icons/tech/hermes.svg", mono: true },
};

export function TechIcon({ name }: { name: string }) {
  const entry = techIcons[name];
  if (!entry) return null;
  if ("src" in entry) {
    return (
      <img
        src={entry.src}
        alt=""
        width={16}
        height={16}
        loading="lazy"
        className={`size-4 shrink-0 object-contain ${entry.mono ? "dark:invert" : ""}`}
      />
    );
  }
  const { icon: Icon, color } = entry;
  return (
    <Icon aria-hidden className="size-4 shrink-0" color={color ?? "currentColor"} />
  );
}
