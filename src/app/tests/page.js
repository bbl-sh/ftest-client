"use client";

import {
  Clock,
  Trophy,
  ArrowRight,
  BookOpen,
  Zap,
  Users,
  TrendingUp,
  Target,
  Swords,
} from "lucide-react";

export default function TestsPage() {
  const tests = [
    {
      id: 1,
      title: "JavaScript Fundamentals",
      description:
        "Test your core JavaScript knowledge with modern ES6+ features",
      quizzes: 25,
      codingProblems: 12,
      challenges: 6,
      difficulty: "Easy",
      duration: "90 min",
      participants: "2.3k",
      href: "/tests/javascript-fundamentals",
    },
    {
      id: 2,
      title: "React Development",
      description:
        "Comprehensive React testing including hooks, state management, and component lifecycle",
      quizzes: 20,
      codingProblems: 15,
      challenges: 8,
      difficulty: "Medium",
      duration: "120 min",
      participants: "1.8k",
      href: "/assessments/react-development",
    },
    {
      id: 3,
      title: "Node.js & Express",
      description:
        "Backend development skills including APIs, middleware, and database integration",
      quizzes: 18,
      codingProblems: 10,
      challenges: 7,
      difficulty: "Medium",
      duration: "105 min",
      participants: "1.2k",
      href: "/assessments/node-express",
    },
    {
      id: 4,
      title: "System Design",
      description:
        "Large-scale system architecture and design patterns for senior developers",
      quizzes: 15,
      codingProblems: 8,
      challenges: 12,
      difficulty: "Hard",
      duration: "180 min",
      participants: "890",
      href: "/assessments/system-design",
    },
    {
      id: 5,
      title: "Python Programming",
      description:
        "Python fundamentals, data structures, and algorithm implementation",
      quizzes: 22,
      codingProblems: 14,
      challenges: 5,
      difficulty: "Easy",
      duration: "100 min",
      participants: "2.1k",
      href: "/assessments/python-programming",
    },
    {
      id: 6,
      title: "Bash Scripting",
      description:
        "Command line proficiency and shell scripting for automation tasks",
      quizzes: 16,
      codingProblems: 8,
      challenges: 4,
      difficulty: "Medium",
      duration: "75 min",
      participants: "650",
      href: "/assessments/bash-scripting",
    },
    {
      id: 7,
      title: "Database Design",
      description:
        "SQL queries, database optimization, and relational database concepts",
      quizzes: 20,
      codingProblems: 12,
      challenges: 6,
      difficulty: "Medium",
      duration: "110 min",
      participants: "1.4k",
      href: "/assessments/database-design",
    },
    {
      id: 8,
      title: "Data Structures & Algorithms",
      description:
        "Complex algorithmic challenges and advanced data structure implementations",
      quizzes: 12,
      codingProblems: 18,
      challenges: 15,
      difficulty: "Hard",
      duration: "150 min",
      participants: "980",
      href: "/assessments/data-structures-algorithms",
    },
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800 border-green-200";
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Hard":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50/30">
      {/* Offset for fixed navbar; tweak value to match Navbar height */}
      <main className="flex-grow ">
        {/* TESTS GRID SECTION (remove extra top margins to avoid double gap) */}
        <section className="relative bg-white ">
          <div className="container mx-auto px-6">
            <div className="mb-10 text-center">
              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                Available Assessments
              </h2>
              <div className="mb-3 inline-flex items-center rounded-full border border-gray-200/60 bg-white/60 px-4 py-1.5 text-xs font-semibold text-gray-700 backdrop-blur-sm">
                <Trophy className="mr-2 h-4 w-4 text-yellow-600" />
                Choose Your Assessment
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {tests.map((test) => (
                <a
                  key={test.id}
                  href={test.href}
                  className="group h-full rounded-xl border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm transition hover:shadow-lg hover:border-gray-300/60 flex flex-col focus:outline-none focus:ring-2 focus:ring-gray-900/20"
                >
                  <div className="flex flex-col gap-4 flex-1">
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
                        <Swords className="h-6 w-6 text-gray-700" />
                      </div>
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${getDifficultyColor(
                          test.difficulty,
                        )}`}
                      >
                        {test.difficulty}
                      </span>
                    </div>

                    <div>
                      <h3 className="mb-1 text-lg font-bold text-gray-900 group-hover:text-gray-800">
                        {test.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {test.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="rounded-lg bg-gray-50 p-2">
                        <div className="text-sm font-bold text-gray-900">
                          {test.quizzes}
                        </div>
                        <div className="text-xs text-gray-500">Quiz</div>
                      </div>
                      <div className="rounded-lg bg-gray-50 p-2">
                        <div className="text-sm font-bold text-gray-900">
                          {test.codingProblems}
                        </div>
                        <div className="text-xs text-gray-500">Problems</div>
                      </div>
                      <div className="rounded-lg bg-gray-50 p-2">
                        <div className="text-sm font-bold text-gray-900">
                          {test.challenges}
                        </div>
                        <div className="text-xs text-gray-500">Challenges</div>
                      </div>
                    </div>

                    <div className="mt-auto flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center">
                        <Clock className="mr-1 h-3 w-3" />
                        {test.duration}
                      </div>
                      <div className="flex items-center">
                        <Users className="mr-1 h-3 w-3" />
                        {test.participants} taken
                      </div>
                    </div>
                  </div>

                  {/* CTA area remains clickable as part of the anchor */}
                  <div className="mt-5 w-full rounded-lg bg-gray-900 px-4 py-2.5 text-center text-sm font-semibold text-white transition group-hover:scale-[1.02] group-hover:bg-black">
                    Start Assessment
                    <ArrowRight className="ml-2 inline-block h-4 w-4" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ASSESSMENT INFO SECTION */}
        <section className="relative bg-white py-16">
          <div className="container mx-auto px-6">
            <div className="mb-10 text-center">
              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                How Assessments Work
              </h2>
              <p className="text-sm text-gray-600">
                Understanding our evaluation process helps you perform your
                best.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                  <Target className="h-5 w-5 text-blue-700" />
                </div>
                <h3 className="mb-1 text-base font-bold text-gray-900">
                  Choose Test
                </h3>
                <p className="text-sm text-gray-600">
                  Select an assessment that matches your experience level and
                  interests.
                </p>
              </div>

              <div className="rounded-lg border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                  <BookOpen className="h-5 w-5 text-green-700" />
                </div>
                <h3 className="mb-1 text-base font-bold text-gray-900">
                  Answer Questions
                </h3>
                <p className="text-sm text-gray-600">
                  Complete quizzes, solve coding problems, and tackle
                  challenges.
                </p>
              </div>

              <div className="rounded-lg border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100">
                  <Zap className="h-5 w-5 text-purple-700" />
                </div>
                <h3 className="mb-1 text-base font-bold text-gray-900">
                  Get Scored
                </h3>
                <p className="text-sm text-gray-600">
                  Receive instant feedback with detailed explanations for
                  improvement.
                </p>
              </div>

              <div className="rounded-lg border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100">
                  <TrendingUp className="h-5 w-5 text-yellow-700" />
                </div>
                <h3 className="mb-1 text-base font-bold text-gray-900">
                  Track Progress
                </h3>
                <p className="text-sm text-gray-600">
                  Monitor your performance and identify areas for skill
                  development.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
