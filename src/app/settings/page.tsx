import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import SettingsForm from "./SettingsForm";

export const instant = false;

export default async function SettingsPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  return <SettingsForm name={session.user.name} email={session.user.email} />;
}
