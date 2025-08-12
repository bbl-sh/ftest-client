"use client";

import {
  ArrowRight,
  CheckCircle2,
  Video,
  PlayCircle,
  Clock,
  Target,
  BarChart3,
  Shield,
  Users,
  Headphones,
  Wifi,
  Monitor,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  MessageCircle,
  Star,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";

export default function CandidateWelcome() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <main className="flex-grow">
        {/* ▸▸ REDESIGNED HERO SECTION */}
        <section className="relative overflow-hidden bg-white">
          <div className="container mx-auto px-6 py-24 lg:grid lg:grid-cols-12 lg:gap-12 lg:py-32">
            {/* Left Column: Text Content */}
            <div className="relative z-10 text-center lg:col-span-7 lg:text-left">
              <div className="mb-4 inline-flex items-center rounded-full bg-green-100/70 px-4 py-2 text-sm font-semibold text-green-700">
                <CheckCircle2 className="mr-2 h-4 w-4 text-green-600" />
                You're invited to interview with us!
              </div>
              <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
                Welcome to Your <br />
                <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  Interview Experience
                </span>
              </h1>

              <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-600 lg:mx-0 lg:text-xl">
                Get ready for your upcoming interview! Follow our simple guide
                to ensure a smooth and successful interview experience. We're
                here to help you succeed.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                <a
                  href="#preparation-checklist"
                  className="w-full transform rounded-full bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl sm:w-auto"
                >
                  Get Your Interview Checklist
                  <ArrowRight className="ml-2 inline-block" />
                </a>
                <a
                  href="#test-setup"
                  className="w-full rounded-full border border-slate-300 bg-white/50 px-8 py-4 text-lg font-semibold text-slate-700 transition duration-300 hover:bg-slate-100 sm:w-auto"
                >
                  <PlayCircle className="mr-2 inline-block" />
                  Test Your Setup
                </a>
              </div>
              <p className="mt-6 text-sm text-slate-500">
                Need help? Contact our support team • Available 24/7
              </p>
            </div>

            {/* Right Column: Abstract Visual Element */}
            <div className="relative mt-16 hidden lg:col-span-5 lg:mt-0 lg:flex">
              <div className="absolute inset-0">
                {/* Background Gradient Shapes */}
                <div className="absolute -top-16 -left-16 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl"></div>
                <div className="absolute -right-16 -bottom-16 h-80 w-80 rounded-full bg-purple-100/50 blur-3xl"></div>
              </div>
              {/* Foreground Floating Cards */}
              <div
                className="relative flex h-full w-full items-center justify-center"
                aria-hidden="true"
              >
                <div className="absolute h-full w-full -rotate-12 rounded-2xl bg-white/30 shadow-lg ring-1 ring-black/5 backdrop-blur-lg"></div>
                <div className="absolute h-full w-full rotate-6 rounded-2xl bg-white/50 shadow-xl ring-1 ring-black/5 backdrop-blur-xl"></div>
                {/* INTERVIEW PREPARATION CARD CONTENT */}
                <div className="relative flex h-full w-full flex-col gap-4 rounded-2xl bg-white/80 p-6 shadow-2xl ring-1 ring-black/5 backdrop-blur-2xl">
                  {/* Header */}
                  <div className="flex items-center gap-2">
                    <div className="grid h-8 w-8 place-content-center rounded-lg bg-green-100 text-green-600">
                      <CheckCircle2 size={16} />
                    </div>
                    <h4 className="font-bold text-slate-700">
                      Interview Checklist
                    </h4>
                  </div>
                  {/* Checklist Items */}
                  <div className="flex-grow space-y-2 rounded-lg bg-slate-50 p-4 shadow-inner">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-slate-600">
                        Camera & mic tested
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-slate-600">
                        Quiet environment ready
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm text-slate-600">
                        Resume nearby
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-slate-400" />
                      <span className="text-sm text-slate-400">
                        Practice questions
                      </span>
                    </div>
                  </div>
                  {/* Fake Interview Time */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 rounded-lg bg-blue-50 p-2 shadow-inner">
                      <div className="grid h-8 w-8 place-content-center rounded-lg bg-blue-100 text-blue-600">
                        <Clock size={16} />
                      </div>
                      <div className="flex-grow">
                        <p className="text-sm font-semibold text-slate-700">
                          Interview Scheduled
                        </p>
                        <p className="text-xs text-slate-500">
                          Tomorrow at 2:00 PM
                        </p>
                      </div>
                      <div className="grid h-8 w-8 place-content-center rounded-lg bg-green-100 text-green-600">
                        <CheckCircle2 size={16} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ▸▸ PREPARATION STEPS SECTION */}
        <section
          id="preparation-checklist"
          className="relative bg-gradient-to-b from-white to-slate-50/50 py-20"
        >
          {/* Subtle background pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.03),transparent_70%)]"></div>
          <div className="relative container mx-auto px-6">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-800">
                How to Prepare for Your Interview
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-gray-600">
                Follow these simple steps to ensure you're ready for a
                successful interview experience.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="group rounded-lg border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 transition-colors duration-300 group-hover:bg-blue-200">
                  <Monitor className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-800">
                  Test Your Technology
                </h3>
                <p className="text-gray-600">
                  Check your camera, microphone, and internet connection 15
                  minutes before your scheduled time. We'll provide a test link.
                </p>
              </div>

              <div className="group rounded-lg border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 transition-colors duration-300 group-hover:bg-green-200">
                  <Target className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-800">
                  Prepare Your Environment
                </h3>
                <p className="text-gray-600">
                  Find a quiet, well-lit space with a clean background. Ensure
                  you won't be interrupted during the interview.
                </p>
              </div>

              <div className="group rounded-lg border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 transition-colors duration-300 group-hover:bg-purple-200">
                  <BarChart3 className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-800">
                  Review the Job Description
                </h3>
                <p className="text-gray-600">
                  Refresh your memory about the role, company values, and
                  prepare specific examples from your experience.
                </p>
              </div>

              <div className="group rounded-lg border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100 transition-colors duration-300 group-hover:bg-orange-200">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-800">
                  Join on Time
                </h3>
                <p className="text-gray-600">
                  Plan to join 5 minutes early. Have your interview link ready
                  and ensure your device is fully charged.
                </p>
              </div>

              <div className="group rounded-lg border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 transition-colors duration-300 group-hover:bg-indigo-200">
                  <Users className="h-6 w-6 text-indigo-600" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-800">
                  Practice Common Questions
                </h3>
                <p className="text-gray-600">
                  Prepare for standard interview questions and practice speaking
                  clearly while looking at the camera.
                </p>
              </div>

              <div className="group rounded-lg border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100 transition-colors duration-300 group-hover:bg-teal-200">
                  <Shield className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-800">
                  Have Backup Ready
                </h3>
                <p className="text-gray-600">
                  Keep a phone or secondary device ready in case of technical
                  issues. Note down our support contact.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ▸▸ TECHNICAL REQUIREMENTS */}
        <section
          id="test-setup"
          className="relative bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50/30 py-20"
        >
          <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(59,130,246,0.02)_25%,transparent_25%),linear-gradient(-45deg,rgba(147,51,234,0.02)_25%,transparent_25%),linear-gradient(45deg,transparent_75%,rgba(59,130,246,0.02)_75%),linear-gradient(-45deg,transparent_75%,rgba(147,51,234,0.02)_75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0px]"></div>
          <div className="relative container mx-auto px-6">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-800">
                Technical Requirements
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-gray-600">
                Make sure your setup meets these requirements for the best
                interview experience.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-blue-700 text-2xl font-bold text-white shadow-lg">
                  1
                </div>
                <h3 className="mb-4 text-xl font-bold text-gray-800">
                  Minimum Requirements
                </h3>
                <div className="space-y-3 text-left">
                  <div className="flex items-center gap-2">
                    <Wifi className="h-5 w-5 text-blue-600" />
                    <span className="text-gray-600">
                      Stable internet connection
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Video className="h-5 w-5 text-purple-600" />
                    <span className="text-gray-600">
                      Working camera & microphone
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Monitor className="h-5 w-5 text-green-600" />
                    <span className="text-gray-600">Modern web browser</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-blue-700 text-2xl font-bold text-white shadow-lg">
                  2
                </div>
                <h3 className="mb-4 text-xl font-bold text-gray-800">
                  Recommended Setup
                </h3>
                <div className="space-y-3 text-left">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-600" />
                    <span className="text-gray-600">Good lighting setup</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Headphones className="h-5 w-5 text-purple-600" />
                    <span className="text-gray-600">Headphones for audio</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                    <span className="text-gray-600">
                      Professional background
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-blue-700 text-2xl font-bold text-white shadow-lg">
                  3
                </div>
                <h3 className="mb-4 text-xl font-bold text-gray-800">
                  Test Your Setup
                </h3>
                <div className="space-y-4">
                  <a
                    href="/system-test"
                    className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-white transition duration-300 hover:bg-blue-700"
                  >
                    <PlayCircle className="mr-2 h-5 w-5" />
                    Test Now
                  </a>
                  <p className="text-sm text-gray-500">
                    Takes less than 2 minutes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ▸▸ TIPS FOR SUCCESS */}
        <section className="relative bg-gradient-to-b from-white via-slate-50/30 to-white py-20">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.05),transparent_70%)]"></div>
          <div className="relative container mx-auto px-6">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-800">
                Tips for Interview Success
              </h2>
              <p className="text-lg text-gray-600">
                Make the most of your interview with these helpful tips from our
                hiring experts.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="rounded-lg border border-white/20 bg-white/80 p-8 shadow-md backdrop-blur-sm">
                <div className="mb-6 flex text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <div className="mb-4 flex items-center">
                  <Target className="mr-2 h-5 w-5 text-blue-600" />
                  <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Interview Approach
                  </span>
                </div>
                <p className="text-gray-700 italic">
                  "Be authentic and take your time to think through your
                  answers. There's no rush – we want to hear your best
                  responses."
                </p>
              </div>

              <div className="rounded-lg border border-white/20 bg-white/80 p-8 shadow-md backdrop-blur-sm">
                <div className="mb-6 flex text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <div className="mb-4 flex items-center">
                  <Video className="mr-2 h-5 w-5 text-green-600" />
                  <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Technical Tips
                  </span>
                </div>
                <p className="text-gray-700 italic">
                  "Speak clearly and maintain good eye contact with the camera.
                  Treat it like you're talking to a person, not a machine."
                </p>
              </div>

              <div className="rounded-lg border border-white/20 bg-white/80 p-8 shadow-md backdrop-blur-sm">
                <div className="mb-6 flex text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <div className="mb-4 flex items-center">
                  <CheckCircle2 className="mr-2 h-5 w-5 text-purple-600" />
                  <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Preparation
                  </span>
                </div>
                <p className="text-gray-700 italic">
                  "Have a copy of your resume, the job description, and any
                  relevant documents nearby for easy reference."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ▸▸ FAQ SECTION */}
        <section className="bg-slate-50/50 py-20">
          <div className="container mx-auto px-6">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-800">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-gray-600">
                Get answers to common questions about the interview process.
              </p>
            </div>
            <div className="mx-auto max-w-3xl space-y-4">
              {[
                {
                  question:
                    "What if I experience technical difficulties during the interview?",
                  answer:
                    "Don't worry! If you experience any technical issues, contact our support team immediately at support@company.com or call +1-555-HELP. We can reschedule or provide alternative solutions.",
                },
                {
                  question: "Can I reschedule my interview if needed?",
                  answer:
                    "Yes, you can reschedule your interview up to 24 hours before the scheduled time. Use the link in your confirmation email or contact our support team.",
                },
                {
                  question: "How long will the interview take?",
                  answer:
                    "Most interviews take between 30-60 minutes, depending on the role. You'll receive the estimated duration in your interview invitation email.",
                },
                {
                  question: "What should I wear for a video interview?",
                  answer:
                    "Dress as you would for an in-person interview. Business casual or professional attire is recommended, especially for the upper body that will be visible on camera.",
                },
                {
                  question: "When will I hear back about the results?",
                  answer:
                    "We typically provide feedback within 3-5 business days after your interview. You'll receive an email update regardless of the outcome.",
                },
                {
                  question: "Can I take notes during the interview?",
                  answer:
                    "Absolutely! Feel free to have notes prepared and take notes during the interview. This shows preparation and engagement.",
                },
              ].map((faq, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-gray-200 bg-white"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="flex w-full items-center justify-between p-6 text-left"
                  >
                    <span className="text-lg font-semibold text-gray-800">
                      {faq.question}
                    </span>
                    {openFaq === index ? (
                      <ChevronUp className="h-5 w-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-500" />
                    )}
                  </button>
                  {openFaq === index && (
                    <div className="border-t border-gray-200 px-6 py-4">
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ▸▸ SUPPORT SECTION */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-16 text-white">
          <div className="container mx-auto px-6 text-center">
            <HelpCircle className="mx-auto mb-6 h-16 w-16" />
            <h2 className="mb-4 text-3xl font-bold">Need Help?</h2>
            <p className="mb-8 text-xl text-blue-100">
              Our support team is here to help you succeed. Don't hesitate to
              reach out!
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <a
                href="mailto:support@company.com"
                className="inline-flex items-center rounded-full bg-white px-8 py-4 text-lg font-semibold text-blue-600 transition duration-300 hover:bg-blue-50"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Email Support
              </a>
              <a
                href="tel:+1-555-HELP"
                className="inline-flex items-center rounded-full border-2 border-white px-8 py-4 text-lg font-semibold text-white transition duration-300 hover:bg-white hover:text-blue-600"
              >
                Call: +1-555-HELP
              </a>
            </div>
            <p className="mt-6 text-blue-200">
              Available 24/7 • Average response time: Under 30 minutes
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
