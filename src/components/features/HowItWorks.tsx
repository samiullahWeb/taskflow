import Link from "next/link";

import { ArrowRight, UserPlus, ListChecks, CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create your account",
    description: "Sign up and set up your personal TaskFlow workspace.",
hoverColor: "group-hover:bg-blue-600",
color: "bg-blue-50 text-blue-600",
    badge: "bg-blue-100 text-blue-700",
  },
  {
    number: "02",
    icon: ListChecks,
    title: "Create your tasks",
    description: "Add projects and break your work into manageable tasks.",
    color: "bg-purple-50 text-purple-600",
    badge: "bg-purple-100 text-purple-700",
   hoverColor: "group-hover:bg-purple-600",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Track your progress",
    description: "Move tasks forward and keep track of what you complete.",
    color: "bg-emerald-50 text-emerald-600",
    badge: "bg-emerald-100 text-emerald-700",
    hoverColor: "group-hover:bg-emerald-600",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-gray-50 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="How it works"
          heading="Get started in three simple steps"
          description="A straightforward way to organize your work and make progress every day."
        />

        <div className="grid gap-7 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50"
              >
                <Link href="/signup" aria-label={step.title} className="absolute inset-0 z-10" />
                {/* Step Number */}
                <span
                  className={`absolute right-6 top-6 rounded-full px-3 py-1 text-xs font-bold ${step.badge}`}
                >
                  STEP {step.number}
                </span>

                {/* Icon */}
                <div
                  className={`mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110 group-hover:text-white ${step.color} ${step.hoverColor}`}
                >
                  <Icon size={28} strokeWidth={2} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-gray-500">
                  {step.description}
                </p>

                {/* Bottom Indicator */}
                <div className="mx-auto mt-7 h-1 w-12 rounded-full bg-blue-100 transition-all duration-300 group-hover:w-20 group-hover:bg-blue-600" />

                {/* Arrow */}
                {index !== steps.length - 1 && (
                  <ArrowRight
                    size={22}
                    className="absolute -right-5 top-1/2 z-10 hidden -translate-y-1/2 text-gray-300 md:block"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
