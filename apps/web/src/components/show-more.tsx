import { ChevronDown } from "lucide-react";

interface ShowMoreProps {
  more: string;
  less: string;
  className?: string;
  children: React.ReactNode;
}

export function ShowMore({ more, less, className, children }: ShowMoreProps) {
  return (
    <details className={className}>
      {/* The state is read from the direct parent, because these can be nested */}
      <summary className="flex w-fit cursor-pointer list-none items-center gap-1 rounded-md font-medium underline hover:text-primary [&::-webkit-details-marker]:hidden">
        <ChevronDown
          aria-hidden
          className="size-4 -rotate-90 [[open]>summary>&]:rotate-0 motion-safe:transition-transform"
        />
        <span className="[[open]>summary>&]:hidden">{more}</span>
        <span className="hidden [[open]>summary>&]:inline">{less}</span>
      </summary>
      {children}
    </details>
  );
}
