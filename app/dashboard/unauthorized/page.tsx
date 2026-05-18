import Link from 'next/link';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 font-sans p-6">
      <div className="bg-white border border-slate-200 rounded-xl p-10 shadow-sm text-center max-w-md w-full space-y-6">
        <div className="w-16 h-16 bg-red-50 text-red-400 rounded-full flex items-center justify-center mx-auto mb-2 border border-red-100">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
          </svg>
        </div>
        
        <div className="space-y-3">
          <h1 className="text-xl font-medium tracking-wide text-slate-700">
            403 Forbidden - Erişim Yetkiniz Yok
          </h1>
          <p className="text-slate-500 text-sm font-medium">
            Bu alana erişim yetkiniz bulunmamaktadır. Lütfen sistem yöneticisiyle iletişime geçin.
          </p>
        </div>
        
        <div className="pt-4">
          <Link
            href="/dashboard"
            className="inline-block bg-sky-400 hover:bg-sky-500 text-white font-medium rounded-lg px-6 py-2.5 transition-colors duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-400"
          >
            Dashboard'a Geri Dön
          </Link>
        </div>
      </div>
    </div>
  );
}
