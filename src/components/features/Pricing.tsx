
import { Check, X, ArrowRight, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";

const plans = [
  {
    name: "Free",
    description: "Everything you need to get started.",
    price: "$0",
    period: "Forever",
    popular: false,
    features: [
      { text: "Basic task management", included: true },
      { text: "Personal projects", included: true },
      { text: "Task tracking", included: true },
      { text: "Team collaboration", included: false },
    ],
  },
  {
    name: "Pro",
    description: "Take your productivity to the next level.",
    price: "$9",
    period: "Per month",
    popular: true,
    features: [
      { text: "Basic task features", included: true },
      { text: "Unlimited projects (coming soon)", included: true },
      { text: "Advanced task management (coming soon)", included: true },
      { text: "Priority support (coming soon)", included: true },
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-slate-50 px-6 py-20">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-700">
            SIMPLE PRICING
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Choose your perfect plan
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-500">
            Everything you need to organize your work and
            achieve more, all in one place.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">

          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`group relative rounded-2xl border p-7 transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl ${
                plan.popular
                  ? "border-blue-500 bg-white text-slate-900 shadow-lg shadow-blue-100"
                  : "border-slate-200 bg-white text-slate-900 shadow-sm hover:border-blue-300"
              }`}
            >

              {/* Popular Label */}
              {plan.popular && (
                <span className="absolute -top-3 right-6 flex items-center gap-1.5 rounded-full border-2 border-blue-600 bg-white px-3 py-1.5 text-xs font-bold text-blue-700 shadow-md">
                  <Sparkles size={13} />
                  MOST POPULAR
                </span>
              )}

              {/* Plan Name */}
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {plan.name}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mt-7 flex items-end gap-2">
                <span className="text-5xl font-bold tracking-tight text-slate-900">
                  {plan.price}
                </span>

                <span className="mb-1 text-sm text-slate-500">
                  / {plan.period}
                </span>
              </div>

              {/* Button */}
              <div className="mt-7">
                {plan.popular ? (
                  <Button
                    href="/upgrade"
                    variant="secondary"
                    className="w-full !border-blue-600 !bg-blue-600 !text-white transition-colors duration-300 hover:!bg-white hover:!text-blue-600"
                  >
                    View Pro
                    <ArrowRight size={17} />
                  </Button>
                ) : (
                  <Button
                    href="/signup"
                    className="w-full"
                  >
                    Get Started
                    <ArrowRight size={17} />
                  </Button>
                )}
              </div>

              {/* Features */}
              <div className="mt-7 border-t border-slate-100 pt-6">
                <p className="mb-5 text-sm font-semibold text-slate-800">
                  What&apos;s included
                </p>

                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature.text}
                      className={`flex items-center gap-3 text-sm ${
                        feature.included
                          ? "text-slate-600"
                          : "text-slate-400"
                      }`}
                    >
                      <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        feature.included
                          ? "bg-green-50 text-green-600"
                          : "bg-slate-100 text-slate-400"
                      }`}>
                        {feature.included ? (
                          <Check size={13} strokeWidth={3} />
                        ) : (
                          <X size={13} />
                        )}
                      </span>

                      {feature.text}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
