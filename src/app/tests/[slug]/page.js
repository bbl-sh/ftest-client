"use client";

import {
  Brain,
  FileCode,
  SquareTerminal,
  ArrowRight,
  Clock,
  Users,
  Sparkles,
} from "lucide-react";

export default function Page() {
  const items = [
    {
      id: "quiz",
      title: "JavaScript Quiz",
      description:
        "Assess core JavaScript knowledge including ES6+ syntax, scoping, async patterns, and browser APIs.",
      icon: Brain,
      stats: { questions: 30, duration: "45 min", participants: "3.2k" },
      cta: "Start Quiz",
      href: "/tests/javascript/quiz",
      accent: "bg-emerald-100 text-emerald-800 border-emerald-200",
    },
    {
      id: "problems",
      title: "Coding Problems",
      description:
        "Solve practical tasks focused on data structures, algorithms, and real-world debugging.",
      icon: FileCode,
      stats: { questions: 12, duration: "90 min", participants: "1.9k" },
      cta: "Start Problems",
      href: "/tests/javascript/coding",
      accent: "bg-blue-100 text-blue-800 border-blue-200",
    },
    {
      id: "challenges",
      title: "Coding Challenges",
      description:
        "Tackle end-to-end challenges with constraints, time pressure, and detailed scoring.",
      icon: SquareTerminal,
      stats: { questions: 6, duration: "120 min", participants: "1.1k" },
      cta: "Start Challenge",
      href: "/javascript/challenges",
      accent: "bg-amber-100 text-amber-800 border-amber-200",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-gray-50/30">
      {/* Use pt-24 to avoid fixed navbar overlap; adjust as needed */}
      <main className="flex-grow pt-12">
        {/* Hero + Cards section fills remaining viewport height to avoid bottom gap */}
        <section className="relative bg-white">
          <div className="container mx-auto px-6 py-14">
            <div className="mx-auto max-w-2xl text-center">
              <div className="mb-3 inline-flex items-center rounded-full border border-gray-200/60 bg-white/60 px-3 py-1 text-xs font-semibold text-gray-700 backdrop-blur-sm">
                <Sparkles className="mr-2 h-4 w-4 text-emerald-600" />
                Assess Skills, Grow Faster
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                Choose an Assessment Path
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Pick a format that fits the current goal—quick concept checks,
                hands-on problem solving, or full-stack challenge runs.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className="group h-full rounded-xl border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm transition hover:border-gray-300/60 hover:shadow-lg flex flex-col focus:outline-none focus:ring-2 focus:ring-gray-900/20"
                  >
                    <div className="flex-1 flex flex-col gap-4">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
                          <Icon className="h-6 w-6 text-gray-700" />
                        </div>
                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-semibold ${item.accent}`}
                        >
                          {item.title.includes("Quiz")
                            ? "Concepts"
                            : item.title.includes("Problems")
                              ? "Practice"
                              : "End-to-End"}
                        </span>
                      </div>

                      {/* Title + Description */}
                      <div>
                        <h3 className="mb-1 text-lg font-bold text-gray-900 group-hover:text-gray-800">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-3">
                          {item.description}
                        </p>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div className="rounded-lg bg-gray-50 p-2">
                          <div className="text-sm font-bold text-gray-900">
                            {item.stats.questions}
                          </div>
                          <div className="text-xs text-gray-500">Items</div>
                        </div>
                        <div className="rounded-lg bg-gray-50 p-2">
                          <div className="flex items-center justify-center gap-1 text-sm font-bold text-gray-900">
                            <Clock className="h-3.5 w-3.5" />
                            {item.stats.duration}
                          </div>
                          <div className="text-xs text-gray-500">Duration</div>
                        </div>
                        <div className="rounded-lg bg-gray-50 p-2">
                          <div className="flex items-center justify-center gap-1 text-sm font-bold text-gray-900">
                            <Users className="h-3.5 w-3.5" />
                            {item.stats.participants}
                          </div>
                          <div className="text-xs text-gray-500">Taken</div>
                        </div>
                      </div>
                    </div>

                    {/* CTA as anchor footer */}
                    <div className="mt-5 w-full rounded-lg bg-gray-900 px-4 py-2.5 text-center text-sm font-semibold text-white transition group-hover:scale-[1.02] group-hover:bg-black">
                      {item.cta}
                      <ArrowRight className="ml-2 inline-block h-4 w-4 align-[-2px]" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* Info strip; ensure background covers */}
        <section className="relative bg-white">
          <div className="container mx-auto px-6 pb-14">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-lg border border-gray-200/60 bg-white/60 p-5 shadow-sm backdrop-blur-sm">
                <h4 className="text-sm font-semibold text-gray-900">
                  Instant Scoring
                </h4>
                <p className="mt-1 text-sm text-gray-600">
                  Receive immediate feedback with explanations to accelerate
                  learning.
                </p>
              </div>
              <div className="rounded-lg border border-gray-200/60 bg-white/60 p-5 shadow-sm backdrop-blur-sm">
                <h4 className="text-sm font-semibold text-gray-900">
                  Realistic Tasks
                </h4>
                <p className="mt-1 text-sm text-gray-600">
                  Problems mirror authentic scenarios, optimizing skills for
                  production needs.
                </p>
              </div>
              <div className="rounded-lg border border-gray-200/60 bg-white/60 p-5 shadow-sm backdrop-blur-sm">
                <h4 className="text-sm font-semibold text-gray-900">
                  Progress Tracking
                </h4>
                <p className="mt-1 text-sm text-gray-600">
                  Track performance and identify focus areas with clear metrics.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Optional footer to ensure full white background even on ultra-short pages */}
      <footer className="bg-white" />
    </div>
  );
}
