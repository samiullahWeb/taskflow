
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Layers size={23} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-blue-600">
              TaskFlow
            </span>
          </Link>
        </div>

        {/* Signup Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/50">
          <div className="mb-7 text-center">
            <h1 className="text-2xl font-bold text-gray-900">
              Create your account
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Get started with TaskFlow today.
            </p>
          </div>

          <form className="space-y-5">
            <Input
              label="Full Name"
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              required
            />

            <Input
              label="Email Address"
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />

            <Input
              label="Password"
              id="password"
              name="password"
              type="password"
              placeholder="Create a password"
              required
            />

            <Button type="submit" className="w-full gap-2">
              Create Account
              <ArrowRight size={18} />
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-blue-600 transition hover:text-blue-700"
            >
              Login
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          © 2026 TaskFlow. All rights reserved.
        </p>
      </div>
    </main>
  );
}
