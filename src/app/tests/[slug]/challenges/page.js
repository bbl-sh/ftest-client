"use client";

import { useMemo, useState } from "react";
import {
  GitBranch,
  Copy,
  CheckCircle2,
  Circle,
  Timer,
  Users,
  Shield,
} from "lucide-react";

export default function Page() {
  const [copied, setCopied] = useState(null);
  const GIT_CLONE = "git clone https://github.com/buildwithgit/sample-repo.git";
  const SERVER_IP = "192.168.0.105";

  const challenges = useMemo(
    () => [
      {
        id: "deploy-api",
        title: "Deploy Node API",
        difficulty: "Medium",
        stats: { time: "~40m", people: "1.2k", secure: true },
        stages: [
          { id: "pull", label: "Clone Starter Repo", done: true },
          { id: "setup", label: "Set Environment", done: false },
          { id: "run", label: "Run Server", done: false },
          { id: "ping", label: "Verify /health", done: false },
        ],
        href: "/challenges/deploy-api",
      },
      {
        id: "prod-db",
        title: "Pro Database Config",
        difficulty: "Hard",
        stats: { time: "~60m", people: "780", secure: true },
        stages: [
          { id: "clone", label: "Clone Database Stack", done: true },
          { id: "env", label: "Add .env", done: true },
          { id: "migrate", label: "Run Migrations", done: false },
          { id: "test", label: "Test Persistence", done: false },
        ],
        href: "/challenges/prod-db",
      },
      {
        id: "container-app",
        title: "Containerize App",
        difficulty: "Easy",
        stats: { time: "~30m", people: "2.1k", secure: false },
        stages: [
          { id: "pull", label: "Get Starter App", done: false },
          { id: "dockerfile", label: "Add Dockerfile", done: false },
          { id: "build", label: "Build Image", done: false },
          { id: "run", label: "Run Container", done: false },
        ],
        href: "/challenges/container-app",
      },
    ],
    [],
  );

  const copy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 1200);
    } catch {}
  };

  const diffBadge = (d) =>
    d === "Easy"
      ? "bg-emerald-100 text-emerald-800 border-emerald-200"
      : d === "Medium"
        ? "bg-amber-100 text-amber-800 border-amber-200"
        : "bg-red-100 text-red-800 border-red-200";

  const progress = (stages) =>
    Math.round((stages.filter((s) => s.done).length / stages.length) * 100);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50/30">
      <main className="flex-1 pt-24">
        {/* Top git/ip bar (single git + IP copy) */}
        <section className="relative bg-white">
          <div className="container mx-auto px-6 py-8">
            <div className="rounded-2xl border border-gray-200/70 bg-white/70 shadow-sm backdrop-blur-md">
              <div className="flex flex-col items-start gap-4 p-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-gray-200/80 bg-white/70 px-3 py-1 text-xs font-semibold text-gray-700">
                    <GitBranch className="h-4 w-4" />
                    BuildWithGit
                  </div>
                  <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900">
                    Clone once, clear stages with focus
                  </h1>
                </div>
                <div className="flex flex-col items-stretch gap-2 sm:flex-row">
                  <button
                    onClick={() => copy(GIT_CLONE, "git")}
                    className="rounded-lg border border-gray-200/70 bg-white/70 px-4 py-2 text-sm font-semibold text-gray-900 hover:border-gray-300/70"
                  >
                    {copied === "git" ? "Copied" : "Copy Git Clone"}
                  </button>
                  <button
                    onClick={() => copy(SERVER_IP, "ip")}
                    className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-black"
                  >
                    {copied === "ip" ? "IP Copied" : `Copy IP: ${SERVER_IP}`}
                  </button>
                </div>
              </div>
              <div className="h-1 rounded-b-2xl bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900" />
            </div>
          </div>
        </section>

        {/* Challenge cards */}
        <section className="relative bg-white">
          <div className="container mx-auto px-6 pb-10">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {challenges.map((c) => {
                const pct = progress(c.stages);
                const currentIndex = c.stages.findIndex((s) => !s.done);
                return (
                  <a
                    key={c.id}
                    href={c.href}
                    className="group h-full overflow-hidden rounded-2xl border border-gray-200/70 bg-white/70 shadow-sm backdrop-blur-md transition hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-gray-900/20"
                    title={c.title}
                  >
                    {/* Accent band */}
                    <div className="h-1 w-full bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900" />

                    <div className="p-6">
                      {/* Header */}
                      <div className="mb-4 flex items-start justify-between">
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                            {c.id}
                          </div>
                          <h3 className="mt-0.5 text-lg font-bold text-gray-900 group-hover:text-gray-800">
                            {c.title}
                          </h3>
                        </div>
                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-semibold ${diffBadge(
                            c.difficulty,
                          )}`}
                        >
                          {c.difficulty}
                        </span>
                      </div>

                      {/* Meta chips (icons only) */}
                      <div className="mb-5 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-md border border-gray-200/70 bg-white/70 px-2 py-1 text-xs text-gray-700">
                          <Timer className="h-3.5 w-3.5" />
                          {c.stats.time}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md border border-gray-200/70 bg-white/70 px-2 py-1 text-xs text-gray-700">
                          <Users className="h-3.5 w-3.5" />
                          {c.stats.people}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs ${
                            c.stats.secure
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                              : "border-gray-200/70 bg-white/70 text-gray-700"
                          }`}
                        >
                          <Shield className="h-3.5 w-3.5" />
                          {c.stats.secure ? "Secure" : "Open"}
                        </span>
                      </div>

                      {/* Progress */}
                      <div className="mb-3 h-2 w-full rounded-full bg-gray-100">
                        <div
                          className="h-2 rounded-full bg-gray-900 transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      {/* Stages — dominant vertical stepper */}
                      <ol className="space-y-3">
                        {c.stages.map((s, i) => {
                          const isCurrent =
                            i === currentIndex ||
                            (currentIndex === -1 && i === c.stages.length - 1);
                          return (
                            <li
                              key={s.id}
                              className={[
                                "flex items-center gap-3 rounded-xl border px-3 py-2.5 transition",
                                s.done
                                  ? "border-emerald-200 bg-emerald-50"
                                  : isCurrent
                                    ? "border-gray-900/30 bg-gray-50"
                                    : "border-gray-200/70 bg-white/70",
                              ].join(" ")}
                            >
                              {s.done ? (
                                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                              ) : (
                                <Circle className="h-5 w-5 text-gray-400" />
                              )}
                              <div className="flex-1">
                                <div
                                  className={[
                                    "text-sm",
                                    s.done
                                      ? "font-semibold text-emerald-800"
                                      : isCurrent
                                        ? "font-semibold text-gray-900"
                                        : "text-gray-700",
                                  ].join(" ")}
                                >
                                  {i + 1}. {s.label}
                                </div>
                                {!s.done && isCurrent && (
                                  <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                                    Current
                                  </div>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
