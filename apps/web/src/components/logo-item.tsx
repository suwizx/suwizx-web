import Image from "next/image";

interface LogoItemProps {
  logo: string;
  title: string;
  description: string;
}

export function LogoItem({ logo, title, description }: LogoItemProps) {
  return (
    <li className="flex gap-3">
      <Image
        width={48}
        height={48}
        unoptimized
        src={logo}
        alt=""
        className="mt-1 size-12 shrink-0 rounded-md border border-border bg-white object-contain p-0.5"
      />
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p>{description}</p>
      </div>
    </li>
  );
}
