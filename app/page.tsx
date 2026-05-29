import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 font-sans p-6">
      <div className="bg-white border border-slate-200 rounded-xl p-10 shadow-sm text-center max-w-lg w-full space-y-6">
        <div className="space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-800">
            SYSTEM ACCESS GATEWAY
          </h1>
          <p className="text-slate-500 text-sm sm:text-base font-medium">
            Secure Authentication and Role Management Simulation
          </p>
        </div>

        <div className="pt-4">
          <Link
            href="/login"
            className="inline-block bg-sky-600 hover:bg-sky-500 text-white font-medium rounded-lg px-6 py-3 transition-colors duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
          >
            Access the Gateway
          </Link>
        </div>
      </div>
    </div>
  );
}
