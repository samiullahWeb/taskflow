"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";

export default function AuthButtons() {
  const { data: session } = authClient.useSession();
  if (session) {
    return (
      <Link href="/dashboard" className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Avatar name={session.user.name} image={session.user.image} />
        Dashboard
      </Link>
    );
  }
  return (
    <>
      <Button href="/login" variant="secondary">Login</Button>
      <Button href="/signup">Get Started</Button>
    </>
  );
}
