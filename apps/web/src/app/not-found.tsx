import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="flex max-w-xl w-full flex-col justify-center gap-6 p-4 py-20">
      <p aria-hidden className="font-mono font-bold text-8xl text-primary">
        404
      </p>
      <div className="flex flex-col gap-2">
        <h1 className="font-bold text-2xl">Page not found</h1>
        <p className="text-muted-foreground">
          This page doesn&apos;t exist, or it has moved. My work, experience and
          contact links are all on the home page.
        </p>
      </div>
      <Button asChild className="w-fit">
        <Link href="/">
          <ArrowLeft /> Back to home
        </Link>
      </Button>
    </main>
  );
}
