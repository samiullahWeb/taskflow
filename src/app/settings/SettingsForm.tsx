"use client";

import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Toast from "@/components/ui/Toast";
import PhotoCard from "./PhotoCard";

type Result = { error: { message?: string } | null };

export default function SettingsForm({ name, email }: { name: string; email: string }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);

  async function run(e: React.FormEvent<HTMLFormElement>, action: (data: (key: string) => string) => Promise<Result>, success: string) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setMessage("");
    try {
      const { error } = await action((key) => String(form.get(key) ?? ""));
      setMessage(error ? (error.message === "Invalid password" ? "Current password is incorrect" : error.message || "Something went wrong") : success);
      return !error;
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <div className="mx-auto max-w-xl space-y-6">
        <Link href="/dashboard" className="text-sm text-blue-600 hover:underline">Back to Dashboard</Link>
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <PhotoCard />

        <Card>
          <form className="space-y-4" onSubmit={(e) => run(e, (get) => authClient.updateUser({ name: get("name").trim() }), "Name updated")}>
            <p className="text-sm text-slate-500">{email}</p>
            <Input id="name" name="name" label="Name" defaultValue={name} minLength={2} maxLength={50} required />
            <Button type="submit" disabled={busy}>Save name</Button>
          </form>
        </Card>

        <Card>
          <form className="space-y-4" onSubmit={(e) => run(e, (get) => get("newPassword") !== get("confirmPassword") ? Promise.resolve({ error: { message: "New passwords do not match" } }) : authClient.changePassword({
            currentPassword: get("currentPassword"), newPassword: get("newPassword"), revokeOtherSessions: true,
          }), "Password changed")}>
            <Input id="currentPassword" name="currentPassword" type="password" label="Current password" autoComplete="current-password" required />
            <Input id="newPassword" name="newPassword" type="password" label="New password" autoComplete="new-password" minLength={8} required />
            <Input id="confirmPassword" name="confirmPassword" type="password" label="Confirm new password" autoComplete="new-password" minLength={8} required />
            <Button type="submit" disabled={busy}>Change password</Button>
          </form>
        </Card>

        <Card className="border-red-200">
          <h2 className="mb-2 font-semibold text-red-700">Delete account</h2>
          <p className="mb-4 text-sm text-slate-500">All your boards, columns and tasks will be permanently deleted.</p>
          {!confirming ? (
            <Button variant="danger" onClick={() => setConfirming(true)}>Delete account</Button>
          ) : (
            <form className="space-y-4" onSubmit={async (e) => {
              const ok = await run(e, (get) => authClient.deleteUser({ password: get("password") }), "Account deleted");
              if (ok) window.location.assign("/");
            }}>
              <Input id="password" name="password" type="password" label="Enter your password to confirm" required />
              <div className="flex gap-3">
                <Button type="submit" variant="danger" disabled={busy}>Yes, delete</Button>
                <Button variant="secondary" onClick={() => setConfirming(false)}>Cancel</Button>
              </div>
            </form>
          )}
        </Card>
      </div>
      <Toast message={message} onClose={() => setMessage("")} />
    </main>
  );
}
