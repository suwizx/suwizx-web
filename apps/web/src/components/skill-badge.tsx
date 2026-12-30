import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { TechIcon } from "@/components/tech-icon";
import { LinkIcon } from "lucide-react";

interface SkillBadgeProps {
  name: string;
  link?: string;
}

export function SkillBadge({ name, link }: SkillBadgeProps) {
  return (
    <Tooltip>
      <TooltipTrigger
        className="flex items-center gap-1 px-2 py-1 border border-border bg-card rounded-md"
        asChild
      >
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="flex gap-1 items-center text-nowrap flex-nowrap"
          >
            <TechIcon name={name} /> {name}
          </a>
        ) : (
          <span>
            <TechIcon name={name} /> {name}
          </span>
        )}
      </TooltipTrigger>
      <TooltipContent className="flex items-center gap-1">
        {name}
        {link && <LinkIcon className="size-3" />}
      </TooltipContent>
    </Tooltip>
  );
}
