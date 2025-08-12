import Link from "next/link";
export default function Result() {
  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-br from-slate-100 via-blue-50 to-purple-50/40 px-4">
      <div className="rounded-2xl bg-white/70 p-10 text-center backdrop-blur-sm shadow-lg">
        <h1 className="mb-4 text-3xl font-extrabold text-slate-800">
          Assessment Submitted!
        </h1>
        <p className="mb-8 max-w-md text-lg text-slate-600">
          Thanks for completing the test. Our team will review your solution and
          recording shortly.
        </p>
        <Link
          href="/"
          className="rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-3 font-semibold text-white shadow hover:brightness-110"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
