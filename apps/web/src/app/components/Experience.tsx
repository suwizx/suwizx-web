import Image from "next/image";
import ProgressiveImage from "@/components/utils/ProgressiveImage";

function EntryLogo({ src }: { src: string }) {
  return (
    <Image
      src={src}
      alt=""
      width={48}
      height={48}
      unoptimized
      className="mt-1 size-12 shrink-0 rounded-md border border-border bg-white object-contain p-1"
    />
  );
}

export default function Experience() {
  return (
    <>
      <section className="flex flex-col gap-4 w-full">
        <h2 className="text-2xl font-bold">Experience</h2>
        <div className="flex flex-col gap-4">
          <ProgressiveImage
            normal="/works/lossless/softnetics.webp"
            small="/works/lossy/softnetics-lossy.jpg"
            alt="Softnetics, a technology consultancy in software and AI"
          />
          <div className="flex gap-3">
            <EntryLogo src="/icons/softnetics.svg" />
            <div>
              <h3 className="font-semibold text-lg">
                Software Engineer Intern
              </h3>
              <p>Softnetics Co., Ltd.</p>
              <p className="text-sm text-muted-foreground">
                Apr 2026 – Jun 2026 · Bangkok, Thailand
              </p>
            </div>
          </div>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>
              Built an internal system for remote access to and management of a
              fleet of point-of-sale (POS) devices.
            </li>
            <li>
              Designed and built the Flutter Desktop system for Flutter Meetup
              2026: <span lang="th">เดี๋ยวนี้คนยังใช้ Flutter อยู่อีกหรอ?</span>{" "}
              (Flutter × Softnetics, True Digital Park) from an initial brief,
              with a QR check-in kiosk, a real-time leaderboard and an AI
              photobooth.
            </li>
          </ul>
        </div>
      </section>
      <section className="flex flex-col gap-4 w-full">
        <h2 className="text-2xl font-bold">Education</h2>
        <div className="flex flex-col gap-4">
          <ProgressiveImage
            normal="/works/lossless/itkmitl.webp"
            small="/works/lossy/itkmitl-lossy.jpg"
            alt="Common area at the School of Information Technology, KMITL"
          />
          <div className="flex gap-3">
            <EntryLogo src="/icons/itkmitl.svg" />
            <div>
              <h3 className="font-semibold text-lg">
                King Mongkut&apos;s Institute of Technology Ladkrabang
              </h3>
              <p>Bachelor of Science in Information Technology</p>
              <p className="text-sm text-muted-foreground">
                2024 – 2028 (expected) · Bangkok, Thailand
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
