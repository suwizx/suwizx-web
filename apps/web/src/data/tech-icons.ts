interface TechIconEntry {
  /** Iconify name, from the Simple Icons or Lucide set */
  icon?: string;
  /** Leave out to follow the text color, for logos too dark to see in dark mode */
  color?: string;
  /** File name in src/assets/tech, for logos missing from Simple Icons */
  logo?: string;
  /** Black artwork that is inverted in dark mode */
  mono?: boolean;
}

// Every skill and project technology needs an entry here, or the build fails
export const techIcons = {
  TypeScript: { icon: "simple-icons:typescript", color: "#3178C6" },
  JavaScript: { icon: "simple-icons:javascript", color: "#F7DF1E" },
  Python: { icon: "simple-icons:python", color: "#3776AB" },
  Java: { icon: "simple-icons:openjdk", color: "#E76F00" },
  HTML: { icon: "simple-icons:html5", color: "#E34F26" },
  CSS: { icon: "simple-icons:css", color: "#663399" },
  React: { icon: "simple-icons:react", color: "#61DAFB" },
  "Next.js": { icon: "simple-icons:nextdotjs" },
  "TanStack Query": { icon: "simple-icons:reactquery", color: "#FF4154" },
  SvelteKit: { icon: "simple-icons:svelte", color: "#FF3E00" },
  Flutter: { icon: "simple-icons:flutter", color: "#02569B" },
  "Tailwind CSS": { icon: "simple-icons:tailwindcss", color: "#06B6D4" },
  "shadcn/ui": { icon: "simple-icons:shadcnui" },
  Motion: { icon: "simple-icons:framer", color: "#0055FF" },
  "React Hook Form": { icon: "simple-icons:reacthookform", color: "#EC5990" },
  Hono: { icon: "simple-icons:hono", color: "#E36002" },
  "Node.js": { icon: "simple-icons:nodedotjs", color: "#5FA04E" },
  Bun: { icon: "simple-icons:bun", color: "#FF73A8" },
  Zod: { icon: "simple-icons:zod", color: "#3E67B1" },
  "Better Auth": { icon: "simple-icons:betterauth" },
  PostgreSQL: { icon: "simple-icons:postgresql", color: "#4169E1" },
  MySQL: { icon: "simple-icons:mysql", color: "#4479A1" },
  SQLite: { icon: "simple-icons:sqlite", color: "#0F80CC" },
  "Cloudflare D1": { icon: "simple-icons:cloudflarepages", color: "#F38020" },
  Redis: { icon: "simple-icons:redis", color: "#FF4438" },
  "Drizzle ORM": { icon: "simple-icons:drizzle", color: "#C5F74F" },
  "Prisma ORM": { icon: "simple-icons:prisma" },
  Linux: { icon: "simple-icons:linux", color: "#FCC624" },
  Docker: { icon: "simple-icons:docker", color: "#2496ED" },
  "Cloudflare Workers": { icon: "simple-icons:cloudflareworkers", color: "#F38020" },
  "Cloudflare R2": { icon: "simple-icons:cloudflarepages", color: "#F38020" },
  "Cloudflare Tunnel": { icon: "simple-icons:cloudflare", color: "#F38020" },
  MinIO: { icon: "simple-icons:minio", color: "#C72E49" },
  Vercel: { icon: "simple-icons:vercel" },
  Supabase: { icon: "simple-icons:supabase", color: "#3ECF8E" },
  Firebase: { icon: "simple-icons:firebase", color: "#FFCA28" },
  "Proxmox VE": { icon: "simple-icons:proxmox", color: "#E57000" },
  Prometheus: { icon: "simple-icons:prometheus", color: "#E6522C" },
  Grafana: { icon: "simple-icons:grafana", color: "#F46800" },
  Git: { icon: "simple-icons:git", color: "#F05032" },
  "GitHub Actions": { icon: "simple-icons:githubactions", color: "#2088FF" },
  Turborepo: { icon: "simple-icons:turborepo", color: "#FF1E56" },
  Figma: { icon: "simple-icons:figma", color: "#F24E1E" },
  "Claude Code": { icon: "simple-icons:claude", color: "#D97757" },
  "Gemini TTS": { icon: "simple-icons:googlegemini", color: "#8E75B2" },
  "AdGuard Home": { icon: "simple-icons:adguard", color: "#68BC71" },
  Biome: { icon: "simple-icons:biome", color: "#60A5FA" },
  "Cloudflare Pages": { icon: "simple-icons:cloudflarepages", color: "#F38020" },
  "Cloudflare Zero Trust": { icon: "simple-icons:cloudflare", color: "#F38020" },
  GSAP: { icon: "simple-icons:gsap", color: "#0AE448" },
  Helm: { icon: "simple-icons:helm" },
  Kubernetes: { icon: "simple-icons:kubernetes", color: "#326CE5" },
  Nginx: { icon: "simple-icons:nginx", color: "#009639" },
  "ONNX Runtime Web": { icon: "simple-icons:onnx" },
  PWA: { icon: "simple-icons:pwa", color: "#5A0FC8" },
  Stripe: { icon: "simple-icons:stripe", color: "#635BFF" },
  Terraform: { icon: "simple-icons:terraform", color: "#844FBA" },
  "Ubuntu Server": { icon: "simple-icons:ubuntu", color: "#E95420" },
  Vite: { icon: "simple-icons:vite", color: "#646CFF" },
  tRPC: { icon: "simple-icons:trpc", color: "#2596BE" },
  SQL: { icon: "lucide:database" },
  "REST APIs": { icon: "lucide:webhook" },
  WebSocket: { icon: "lucide:cable" },
  NextAuth: { icon: "lucide:key-round" },
  "TanStack Start": { logo: "tanstack", mono: true },
  "TanStack Router": { logo: "tanstack", mono: true },
  Elysia: { logo: "elysiajs" },
  AWS: { logo: "aws", mono: true },
  Playwright: { logo: "playwright" },
  "Hermes Agent": { logo: "hermes", mono: true },
} satisfies Record<string, TechIconEntry>;

export type TechName = keyof typeof techIcons;

export const techNames = Object.keys(techIcons) as [TechName, ...TechName[]];

export function getTechIcon(name: TechName): TechIconEntry {
  return techIcons[name];
}
