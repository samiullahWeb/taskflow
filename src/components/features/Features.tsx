import Link from "next/link";

import {
  LayoutDashboard,
  GripVertical,
  Users,
  ArrowUpRight,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const features = [
  {
    number: "01",
    icon: LayoutDashboard,
    title: "Project Management",
    description:
      "Organize your projects and keep all important information in one place.",
  },
  {
    number: "02",
    icon: GripVertical,
    title: "Task Tracking",
    description:
      "Track tasks through different stages and always know what needs to be done.",
  },
  {
    number: "03",
    icon: Users,
    title: "Work Together",
    description:
      "Team collaboration features are planned and will be available soon.",
    comingSoon: true,
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Features"
          heading="Everything you need to stay organized"
          description="Simple tools to help you manage projects, track tasks, and stay focused on your goals."
        />

        <div className="grid gap-7 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transform-gpu transition-transform duration-500 ease-in-out hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-100/50 hover:border-blue-200"
              >
                <Link href="/signup" aria-label={feature.title} className="absolute inset-0 z-10" />
                {/* Top Accent */}
                <div className="absolute left-0 top-0 h-1 w-0 bg-blue-600 transition-all duration-300 group-hover:w-full" />

                {/* Icon and Number */}
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <span className="text-sm font-bold tracking-wider text-slate-300 transition-colors duration-300 group-hover:text-blue-600">
                    {feature.number}
                  </span>
                </div>

                {/* Title */}
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold tracking-tight text-slate-900">
                    {feature.title}
                  </h3>

                  <ArrowUpRight
                    size={20}
                    className="shrink-0 text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </div>

                {/* Description */}
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>

                {/* Coming Soon */}
                {feature.comingSoon && (
                  <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    Coming soon
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
