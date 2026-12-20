
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-lg text-center">

        <p className="text-8xl font-extrabold tracking-tight text-blue-600">
          404
        </p>

        <h1 className="mt-5 text-3xl font-bold text-gray-900">
          Page not found
        </h1>

        <p className="mt-4 leading-7 text-gray-500">
          Sorry, the page you are looking for does not exist
          or may have been moved.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg"
        >
          <Home size={18} />
          Back to Home
        </Link>

      </div>
    </main>
  );
}
