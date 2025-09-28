"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Flag,
  CheckCircle2,
  Circle,
  Clock,
  ArrowRight,
} from "lucide-react";

/* Countdown timer component */
function QuizTimer({ initialSeconds = 45 * 60, onEnd }) {
  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    let raf;
    let last = Date.now();

    const tick = () => {
      const now = Date.now();
      const delta = Math.floor((now - last) / 1000);
      if (delta >= 1) {
        setRemaining((r) => {
          const next = Math.max(0, r - delta);
          if (next === 0 && r !== 0 && typeof onEnd === "function") onEnd();
          return next;
        });
        last = now;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onEnd]);

  const m = String(Math.floor(remaining / 60)).padStart(2, "0");
  const s = String(remaining % 60).padStart(2, "0");

  return (
    <span className="tabular-nums">
      {m}:{s}
    </span>
  );
}

export default function Page() {
  // Sample quiz data
  const questions = useMemo(
    () => [
      {
        id: 1,
        title: "Variable Scoping",
        prompt:
          "What is the output of the following code snippet and why?\n\nfor (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0);\n}",
        options: ["0 1 2", "3 3 3", "0 0 0", "1 2 3"],
      },
      {
        id: 2,
        title: "Arrow Functions",
        prompt:
          "Which statement about arrow functions is correct regarding 'this' binding?",
        options: [
          "They rebind 'this' per call",
          "They lexically capture 'this'",
          "They have their own 'arguments'",
          "They require 'new' for instantiation",
        ],
      },
      {
        id: 3,
        title: "Async/Await",
        prompt:
          "What happens if 'await' is used outside of an async function in standard JS modules?",
        options: [
          "It throws a syntax error",
          "It blocks the main thread",
          "It is equivalent to Promise.then",
          "It silently fails at runtime",
        ],
      },
      {
        id: 4,
        title: "Array Methods",
        prompt:
          "Which method returns a new array with elements that pass a test implemented by the provided function?",
        options: ["map", "forEach", "filter", "reduce"],
      },
      {
        id: 5,
        title: "Event Loop",
        prompt:
          "In the browser event loop, which queue are microtasks scheduled on?",
        options: [
          "Animation frame queue",
          "Macrotask queue",
          "Microtask queue",
          "Render queue",
        ],
      },
      {
        id: 6,
        title: "Event Loop",
        prompt:
          "In the browser event loop, which queue are microtasks scheduled on?",
        options: [
          "Animation frame queue",
          "Macrotask queue",
          "Microtask queue",
          "Render queue",
        ],
      },
    ],
    [],
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { [id]: optionIndex }
  const [flags, setFlags] = useState({}); // { [id]: boolean }
  const [timeUp, setTimeUp] = useState(false);

  const current = questions[currentIndex];

  const selectOption = (qId, optIdx) =>
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));

  const clearAnswer = (qId) =>
    setAnswers((prev) => {
      const { [qId]: _, ...rest } = prev;
      return rest;
    });

  const toggleFlag = (qId) =>
    setFlags((prev) => ({ ...prev, [qId]: !prev[qId] }));

  const goTo = (idx) => setCurrentIndex(idx);

  const prev = () => setCurrentIndex((i) => Math.max(0, i - 1));
  const next = () =>
    setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));

  const progressCount = Object.keys(answers).length;
  const progressPct = Math.round((progressCount / questions.length) * 100);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50/30">
      {/* Offset for fixed navbar; adjust pt-24 to your navbar height */}
      <main className="flex-1 pt-24">
        <section className="relative bg-white">
          <div className="container mx-auto px-6 py-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Sidebar */}
              <aside className="lg:col-span-4 xl:col-span-3">
                <div className="sticky top-24 rounded-xl border border-gray-200/60 bg-white/60 p-5 shadow-sm backdrop-blur-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="text-sm font-semibold text-gray-900">
                      Questions
                    </div>
                    <div className="flex items-center text-xs text-gray-600">
                      <Clock className="mr-1 h-3.5 w-3.5" />
                      <QuizTimer
                        initialSeconds={45 * 60}
                        onEnd={() => setTimeUp(true)}
                      />
                    </div>
                  </div>

                  {timeUp && (
                    <div className="mb-4 rounded-md bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 border border-amber-200">
                      Time is up. Submit answers.
                    </div>
                  )}

                  <div className="grid grid-cols-5 gap-2">
                    {questions.map((q, idx) => {
                      const answered = answers[q.id] !== undefined;
                      const flagged = !!flags[q.id];
                      const isActive = idx === currentIndex;

                      return (
                        <a
                          key={q.id}
                          href={`#q-${q.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            goTo(idx);
                          }}
                          className={[
                            "group relative flex h-9 items-center justify-center rounded-md border text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-gray-900/20",
                            isActive
                              ? "border-gray-900 bg-gray-900 text-white"
                              : "border-gray-200/60 bg-white/60 text-gray-700 hover:border-gray-300/60",
                          ].join(" ")}
                          title={q.title}
                        >
                          {idx + 1}
                          {flagged && (
                            <span className="absolute -right-1 -top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-white">
                              !
                            </span>
                          )}
                          {answered && !flagged && (
                            <CheckCircle2 className="absolute -right-1 -top-1 h-4 w-4 text-emerald-600" />
                          )}
                        </a>
                      );
                    })}
                  </div>

                  <div className="mt-5 rounded-lg bg-gray-50 p-3 text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      Answered
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="inline-flex h-2 w-2 rounded-full bg-amber-500" />
                      Flagged
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="inline-flex h-2 w-2 rounded-full bg-gray-300" />
                      Unanswered
                    </div>
                  </div>
                </div>
              </aside>

              {/* Main card */}
              <div className="lg:col-span-8 xl:col-span-9">
                <div
                  id={`q-${current.id}`}
                  className="rounded-xl border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm"
                >
                  {/* Header */}
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <div className="text-xs font-semibold text-gray-500">
                        Question {currentIndex + 1} of {questions.length}
                      </div>
                      <h1 className="text-lg font-bold text-gray-900">
                        {current.title}
                      </h1>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-semibold text-gray-500">
                        Progress
                      </div>
                      <div className="mt-1 h-2 w-32 rounded-full bg-gray-100">
                        <div
                          className="h-2 rounded-full bg-gray-900 transition-all"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Prompt */}
                  <pre className="mb-4 whitespace-pre-wrap rounded-lg bg-gray-50 p-4 text-sm text-gray-800">
                    {current.prompt}
                  </pre>

                  {/* Options */}
                  <div className="space-y-2">
                    {current.options.map((opt, i) => {
                      const selected = answers[current.id] === i;
                      return (
                        <label
                          key={i}
                          className={[
                            "flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition",
                            selected
                              ? "border-gray-900 bg-gray-900 text-white"
                              : "border-gray-200/60 bg-white/60 hover:border-gray-300/60",
                          ].join(" ")}
                        >
                          <input
                            type="radio"
                            name={`q-${current.id}`}
                            className="hidden"
                            checked={selected}
                            onChange={() => selectOption(current.id, i)}
                          />
                          {selected ? (
                            <CheckCircle2 className="h-5 w-5" />
                          ) : (
                            <Circle className="h-5 w-5 text-gray-400" />
                          )}
                          <span
                            className={
                              selected ? "text-white" : "text-gray-800"
                            }
                          >
                            {opt}
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => clearAnswer(current.id)}
                        className="rounded-lg border border-gray-200/60 bg-white/60 px-3 py-2 text-sm font-semibold text-gray-800 transition hover:border-gray-300/60"
                      >
                        Clear
                      </button>
                      <button
                        onClick={() => toggleFlag(current.id)}
                        className={[
                          "inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition",
                          flags[current.id]
                            ? "border-amber-500 bg-amber-50 text-amber-700"
                            : "border-gray-200/60 bg-white/60 text-gray-800 hover:border-gray-300/60",
                        ].join(" ")}
                      >
                        <Flag className="h-4 w-4" />
                        {flags[current.id] ? "Flagged" : "Flag"}
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={prev}
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200/60 bg-white/60 px-3 py-2 text-sm font-semibold text-gray-800 transition hover:border-gray-300/60 disabled:opacity-50"
                        disabled={currentIndex === 0}
                      >
                        <ChevronLeft className="h-4 w-4" />
                        Previous
                      </button>
                      <button
                        onClick={next}
                        className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-black disabled:opacity-50"
                        disabled={currentIndex === questions.length - 1}
                      >
                        Next
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Footer bar */}
                <div className="mt-4 rounded-xl border border-gray-200/60 bg-white/60 p-4 shadow-sm backdrop-blur-sm">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-sm text-gray-700">
                      Answered {progressCount} / {questions.length}
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href="/assessments"
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200/60 bg-white/60 px-3 py-2 text-sm font-semibold text-gray-800 transition hover:border-gray-300/60"
                      >
                        Exit
                      </a>
                      <button className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-black">
                        Submit
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              {/* end main */}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
