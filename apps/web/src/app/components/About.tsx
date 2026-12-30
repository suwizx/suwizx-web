import Image from "next/image";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { BkkjsLogo } from "@/components/bkkjs-logo";
import { StupidLogo } from "@/components/stupid-logo";

export default function About() {
  return (
    <section className="flex flex-col gap-4 w-full ">
      <p className="inline ">
        I am Suwijak Promsatid, a full-stack TypeScript developer and third-year
        student in{" "}
        <span>
          <Tooltip>
            <TooltipTrigger className="inline-flex w-fit gap-1 border border-border bg-card rounded-md px-1 items-center align-middle">
              <Image
                width={20}
                height={20}
                unoptimized
                src={"/icons/itkmitl.svg"}
                alt="IT KMITL Logo"
              />
              IT@KMITL
            </TooltipTrigger>
            <TooltipContent>Information Technology at KMITL</TooltipContent>
          </Tooltip>
        </span>{" "}
        and an alumnus of{" "}
        <span>
          <Tooltip>
            <TooltipTrigger className="inline-flex w-fit gap-1 border border-border bg-card rounded-md px-1 items-center align-middle">
              <Image
                width={20}
                height={20}
                unoptimized
                src={"/icons/ywc.ico"}
                alt="Young Webmasters Camp 20 Logo"
              />
              YWC20
            </TooltipTrigger>
            <TooltipContent>Young Webmasters Camp 20</TooltipContent>
          </Tooltip>
        </span>{" "}
        in the Web Programming major.
      </p>
      <p>
        I build and ship web applications with React, Next.js and SvelteKit on
        Cloudflare Workers, including official event platforms for KMITL&apos;s
        IT faculty. I interned at Softnetics on internal operations tooling for
        point-of-sale fleets, and I use AI coding agents such as Claude Code
        daily, with automated tests and code review to check their work.
      </p>
      <p>
        I actively participate in tech events and meetups such as{" "}
        <span>
          <Tooltip>
            <TooltipTrigger className="inline-flex w-fit gap-1 border border-border bg-card rounded-md px-1 py-0.5 items-center align-middle">
              <BkkjsLogo className="w-10 h-5 text-foreground" />
              BKK.JS
            </TooltipTrigger>
            <TooltipContent>BKK.JS</TooltipContent>
          </Tooltip>
        </span>{" "}
        and{" "}
        <span>
          <Tooltip>
            <TooltipTrigger className="inline-flex w-fit gap-1 border border-border bg-card rounded-md px-1 py-0.5 items-center align-middle">
              <StupidLogo className="w-5 h-5 text-foreground" />
              Stupid Hack
            </TooltipTrigger>
            <TooltipContent>Stupid Hackathon 9</TooltipContent>
          </Tooltip>
        </span>{" "}
        . I am also an active contributor to various activities at IT KMITL,
        including the{" "}
        <span>
          <Tooltip>
            <TooltipTrigger className="inline-flex w-fit gap-1 border border-border bg-card rounded-md px-1 py-0.5 items-center align-middle">
              <Image
                width={20}
                height={20}
                unoptimized
                src={"/icons/oph.jpg"}
                alt="IT Open House Logo"
                className="rounded-sm"
              />
              IT Open House
            </TooltipTrigger>
            <TooltipContent>IT KMITL Open House</TooltipContent>
          </Tooltip>
        </span>{" "}
        ,{" "}
        <span>
          <Tooltip>
            <TooltipTrigger className="inline-flex w-fit gap-1 border border-border bg-card rounded-md px-1 py-0.5 items-center align-middle">
              <Image
                width={20}
                height={20}
                unoptimized
                src={"/icons/tobe.jpg"}
                alt="TobeIT Logo"
                className="rounded-sm"
              />
              TobeIT
            </TooltipTrigger>
            <TooltipContent>TobeIT</TooltipContent>
          </Tooltip>
        </span>{" "}
        , and{" "}
        <span>
          <Tooltip>
            <TooltipTrigger className="inline-flex w-fit gap-1 border border-border bg-card rounded-md px-1 py-0.5 items-center align-middle">
              <Image
                width={20}
                height={20}
                unoptimized
                src={"/icons/itcamp.jpg"}
                alt="IT Camp Logo"
                className="rounded-sm"
              />
              IT Camp
            </TooltipTrigger>
            <TooltipContent>IT Camp</TooltipContent>
          </Tooltip>
        </span>{" "}
        , etc.
      </p>
      <p>
        Additionally, my friends and I co-founded a technology club called "
        <span>
          <Tooltip>
            <TooltipTrigger className="inline-flex w-fit gap-1 border border-border bg-card rounded-md px-1 py-0.5 items-center align-middle">
              <Image
                width={20}
                height={20}
                unoptimized
                src={"/icons/creasy.svg"}
                alt="Creasy Club Logo"
                className="rounded-sm"
              />
              Creasy Club
            </TooltipTrigger>
            <TooltipContent>Creasy Club</TooltipContent>
          </Tooltip>
        </span>
        ", inspired by Creatorsgarten, with the goal of sharing knowledge and
        experiences with others. We have organized several tech conferences and
        plan to host many more activities in the future.
      </p>
    </section>
  );
}
