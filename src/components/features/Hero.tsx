
"use client";

import { ArrowRight, CheckCircle2, Clock3, Images, Users } from "lucide-react";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { useState } from "react";


const tasks = [
  { title: "Design landing page", tag: "Design", color: "bg-purple-100 text-purple-700" },
  { title: "Build dashboard", tag: "Development", color: "bg-blue-100 text-blue-700" },
  { title: "Review project", tag: "Planning", color: "bg-green-100 text-green-700" },
];

export default function Hero() {

const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="overflow-hidden bg-gradient-to-b from-blue-50 to-white px-6 pb-16  pt-10 sm:pt-16">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            Organize your work, simply
          </div>

          <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Manage your projects.
            <span className="text-blue-600"> Achieve more.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            Keep your tasks, projects, and team organized in one simple
            workspace. Focus on what matters and get things done.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/signup" className="gap-2">
              Get Started Free <ArrowRight size={18} />
            </Button>

            <Button href="#features" variant="secondary">
              Explore Features
            </Button>

<button
  type="button"
  onClick={() => setIsModalOpen(true)}
  className="rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-blue-600 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50"
>
  Watch Demo
</button>

          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-green-600" />
              Easy to use
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-green-600" />
              Stay organized
            </span>
          </div>
        </div>

<div className="relative">
  <img
    src="/images/hero.png"
    alt="TaskFlow project management illustration"
    className="w-full h-auto rounded-2xl border border-gray-200 shadow-2xl shadow-blue-900/10"
  />
</div>
        
      </div>

<Modal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  title="Welcome to TaskFlow"
>
  <p className="leading-7">
    TaskFlow helps you organize projects, manage tasks, and
    keep your work in one simple workspace.
  </p>

  <div className="mt-5 rounded-xl bg-blue-50 p-4">
    <p className="font-semibold text-blue-700">
      Your work, organized.
    </p>
    <p className="mt-2 text-sm text-gray-600">
      Create projects, track progress, and manage your tasks easily.
    </p>
  </div>
</Modal>


    </section>
  );
}
