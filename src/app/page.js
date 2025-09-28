"use client";

import {
  ArrowRight,
  CheckCircle2,
  Video,
  PlayCircle,
  Star,
  Target,
  BarChart3,
  Shield,
  Users,
  Clock,
  TrendingUp,
  Monitor,
} from "lucide-react";
// Removed unused state and icons like ChevronDown, HelpCircle, etc.

export default function CandidateWelcome() {
  // The FAQ state is no longer needed as the section has been removed to match the new design.

  return (
    <div className="flex min-h-screen flex-col bg-gray-50/30">
      <main className="flex-grow">
        {/* ▸▸ HERO SECTION (Redesigned to match svelte) */}
        <section className="relative overflow-hidden bg-white">
          <div className="container mx-auto px-6 py-20 lg:grid lg:grid-cols-12 lg:gap-12 lg:py-24">
            {/* Left Column: Text Content */}
            <div className="relative z-10 text-center lg:col-span-7 lg:text-left">
              <div className="mb-3 inline-flex items-center rounded-full border border-gray-200/60 bg-white/60 px-4 py-1.5 text-xs font-semibold text-gray-700 backdrop-blur-sm">
                <CheckCircle2 className="mr-2 h-4 w-4 text-green-600" />
                You are invited to interview with us!
              </div>
              <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
                Welcome to Your <br />
                <span className="text-gray-800">Interview Experience</span>
              </h1>
              <p className="mx-auto mb-8 max-w-2xl text-base text-gray-600 lg:mx-0 lg:text-lg">
                Get ready for your upcoming interview! Follow our simple guide
                to ensure a smooth and successful interview experience. We're
                here to help you succeed.
              </p>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
                <a
                  href="#preparation-checklist"
                  className="w-full transform rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-black sm:w-auto"
                >
                  Start the interview
                  <ArrowRight className="ml-2 inline-block h-4 w-4" />
                </a>
                <a
                  href="#test-setup"
                  className="w-full rounded-xl border border-gray-200/60 bg-white/60 px-6 py-3 text-sm font-semibold text-gray-800 backdrop-blur-sm transition hover:bg-white sm:w-auto"
                >
                  <PlayCircle className="mr-2 inline-block h-4 w-4 text-red-300" />
                  Test Your Setup
                </a>
              </div>
              <p className="mt-4 text-xs text-gray-500">
                Need help? Contact our support team • Available 24/7
              </p>
            </div>

            {/* Right Column: Visual Element */}
            <div className="relative mt-12 hidden lg:col-span-5 lg:mt-0 lg:flex">
              <div className="relative flex h-80 w-full items-center justify-center">
                <div className="absolute h-full w-full -rotate-6 rounded-2xl bg-white/40 shadow-md ring-1 ring-black/5 backdrop-blur-md"></div>
                <div className="absolute h-full w-full rotate-3 rounded-2xl bg-white/70 shadow-lg ring-1 ring-black/5 backdrop-blur-lg"></div>
                <div className="relative flex h-full w-full flex-col gap-3 rounded-2xl bg-white/80 p-5 shadow-2xl ring-1 ring-black/5 backdrop-blur-xl">
                  <div className="flex items-center gap-2">
                    <div className="grid h-8 w-8 place-content-center rounded-lg bg-gray-100 text-gray-700">
                      <BarChart3 size={16} className="text-purple-600" />
                    </div>
                    <h4 className="font-bold text-gray-700">
                      Interview Preparation
                    </h4>
                  </div>
                  <div className="flex-grow overflow-hidden rounded-lg bg-gray-50">
                    {/* Placeholder image matches the svelte component's structure */}
                    <img
                      src="https://images.unsplash.com/photo-1554224155-16954435a260?q=80&w=2070"
                      alt="Interview preparation"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ▸▸ FEATURES SECTION (was "Preparation Steps") */}
        <section id="preparation-checklist" className="relative bg-white py-16">
          <div className="relative container mx-auto px-6">
            <div className="mb-10 text-center">
              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                How to Prepare for Your Interview
              </h2>
              <p className="mx-auto max-w-2xl text-sm text-gray-600">
                Follow these simple steps to ensure you're ready for a
                successful interview experience.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Card 1 */}
              <div className="group rounded-lg border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm transition hover:shadow-md">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                  <Monitor className="h-5 w-5 text-blue-700" />
                </div>
                <h3 className="mb-1 text-base font-bold text-gray-900">
                  Test Your Technology
                </h3>
                <p className="text-sm text-gray-600">
                  Check your camera, microphone, and internet connection 15
                  minutes before your scheduled time.
                </p>
              </div>
              {/* Card 2 */}
              <div className="group rounded-lg border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm transition hover:shadow-md">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                  <Target className="h-5 w-5 text-indigo-700" />
                </div>
                <h3 className="mb-1 text-base font-bold text-gray-900">
                  Prepare Your Environment
                </h3>
                <p className="text-sm text-gray-600">
                  Find a quiet, well-lit space with a clean background. Ensure
                  you won't be interrupted.
                </p>
              </div>
              {/* Card 3 */}
              <div className="group rounded-lg border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm transition hover:shadow-md">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                  <BarChart3 className="h-5 w-5 text-purple-700" />
                </div>
                <h3 className="mb-1 text-base font-bold text-gray-900">
                  Review the Job Description
                </h3>
                <p className="text-sm text-gray-600">
                  Refresh your memory about the role, company values, and
                  prepare specific examples.
                </p>
              </div>
              {/* Card 4 */}
              <div className="group rounded-lg border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm transition hover:shadow-md">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                  <Clock className="h-5 w-5 text-red-700" />
                </div>
                <h3 className="mb-1 text-base font-bold text-gray-900">
                  Join on Time
                </h3>
                <p className="text-sm text-gray-600">
                  Plan to join 5 minutes early. Have your interview link ready
                  and your device charged.
                </p>
              </div>
              {/* Card 5 */}
              <div className="group rounded-lg border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm transition hover:shadow-md">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                  <Users className="h-5 w-5 text-orange-600" />
                </div>
                <h3 className="mb-1 text-base font-bold text-gray-900">
                  Practice Common Questions
                </h3>
                <p className="text-sm text-gray-600">
                  Prepare for standard questions and practice speaking clearly
                  while looking at the camera.
                </p>
              </div>
              {/* Card 6 */}
              <div className="group rounded-lg border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm transition hover:shadow-md">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                  <TrendingUp className="h-5 w-5 text-teal-600" />
                </div>
                <h3 className="mb-1 text-base font-bold text-gray-900">
                  Have Backup Ready
                </h3>
                <p className="text-sm text-gray-600">
                  Keep a phone or secondary device ready in case of technical
                  issues.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ▸▸ HOW IT WORKS (was "Technical Requirements") */}
        <section id="test-setup" className="relative bg-white py-16">
          <div className="container mx-auto px-6">
            <div className="mb-10 text-center">
              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                Technical Requirements
              </h2>
              <p className="mx-auto max-w-xl text-sm text-gray-600">
                Make sure your setup meets these requirements for the best
                interview experience.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm">
                <h3 className="mb-2 text-base font-bold text-gray-900">
                  Path A • Check Requirements
                </h3>
                <ol className="space-y-3 text-sm text-gray-800">
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white">
                      1
                    </span>
                    <span>
                      Stable internet, a working camera & microphone, and a
                      modern web browser are required.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white">
                      2
                    </span>
                    <span>
                      We recommend good lighting and headphones for the best
                      quality audio and video.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white">
                      3
                    </span>
                    <span>
                      Find a quiet space with a professional background to avoid
                      distractions.
                    </span>
                  </li>
                </ol>
              </div>
              <div className="rounded-xl border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm">
                <h3 className="mb-2 text-base font-bold text-gray-900">
                  Path B • Test Your Setup
                </h3>
                <ol className="space-y-3 text-sm text-gray-800">
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white">
                      1
                    </span>
                    <span>
                      Click the button below to start a quick system test.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white">
                      2
                    </span>
                    <span>
                      The test checks your camera, microphone, and connection
                      speed.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white">
                      3
                    </span>
                    <span>
                      This process takes less than 2 minutes and ensures you're
                      ready to go.
                    </span>
                  </li>
                </ol>
                <div className="mt-5">
                  <a
                    href="/system-test"
                    className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:scale-105 hover:bg-black"
                  >
                    Test Your Setup Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ▸▸ TESTIMONIALS (was "Tips for Success") */}
        <section className="relative bg-white py-16">
          <div className="relative container mx-auto px-6">
            <div className="mb-10 text-center">
              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                Tips for Interview Success
              </h2>
              <p className="text-sm text-gray-600">
                Helpful tips from our hiring experts.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Card 1 */}
              <div className="rounded-lg border border-gray-200/60 bg-white/80 p-6 shadow-sm backdrop-blur-sm">
                <div className="mb-4 flex text-yellow-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mb-5 text-gray-700">
                  "Be authentic and take your time to think through your
                  answers. There's no rush – we want to hear your best
                  responses."
                </p>
                <div className="flex items-center">
                  <div className="mr-3 h-10 w-10 rounded-full bg-slate-200 grid place-items-center">
                    <Target className="h-5 w-5 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">
                      Hiring Expert
                    </p>
                    <p className="text-xs text-gray-500">Interview Approach</p>
                  </div>
                </div>
              </div>
              {/* Card 2 */}
              <div className="rounded-lg border border-gray-200/60 bg-white/80 p-6 shadow-sm backdrop-blur-sm">
                <div className="mb-4 flex text-yellow-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mb-5 text-gray-700">
                  "Speak clearly and maintain good eye contact with the camera.
                  Treat it like you're talking to a person, not a machine."
                </p>
                <div className="flex items-center">
                  <div className="mr-3 h-10 w-10 rounded-full bg-slate-200 grid place-items-center">
                    <Video className="h-5 w-5 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">
                      Technical Recruiter
                    </p>
                    <p className="text-xs text-gray-500">Technical Tips</p>
                  </div>
                </div>
              </div>
              {/* Card 3 */}
              <div className="rounded-lg border border-gray-200/60 bg-white/80 p-6 shadow-sm backdrop-blur-sm">
                <div className="mb-4 flex text-yellow-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mb-5 text-gray-700">
                  Have a copy of your resume, the job description, and any
                  relevant documents nearby for easy reference.
                </p>
                <div className="flex items-center">
                  <div className="mr-3 h-10 w-10 rounded-full bg-slate-200 grid place-items-center">
                    <CheckCircle2 className="h-5 w-5 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">
                      Career Coach
                    </p>
                    <p className="text-xs text-gray-500">Preparation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
