
import Link from "next/link";
import { Layers } from "lucide-react";

type LogoProps = {
  size?: "navbar" | "footer";
};

export default function Logo({ size = "navbar" }: LogoProps) {
  const isFooter = size === "footer";

  return (
    <Link href="/" className="flex items-center gap-2">
      <div
        className={`flex items-center justify-center rounded-xl bg-blue-600 text-white ${
          isFooter ? "h-10 w-10" : "h-9 w-9"
        }`}
      >
        <Layers size={isFooter ? 23 : 21} />
      </div>

      <span
        className={`font-bold tracking-tight ${
          isFooter ? "text-2xl text-white" : "text-xl text-blue-600"
        }`}
      >
        TaskFlow
      </span>
    </Link>
  );
}
