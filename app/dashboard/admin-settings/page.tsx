import Link from 'next/link';

export default function AdminSettingsPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-6 sm:p-12 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-medium text-slate-700 tracking-wide">
              Admin Ayarları
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Sistem geneli kritik konfigürasyonlar ve güvenlik
            </p>
          </div>
          <Link
            href="/dashboard"
            className="text-sm font-medium px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg transition-colors duration-200 shadow-sm"
          >
            Dashboard'a Geri Dön
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Sistem Logları */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5">
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide">Sistem Logları</h3>
            <div className="space-y-3">
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-xs font-mono text-slate-600">
                [10:45:02] USER_LOGIN: admin@system.com
              </div>
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-xs font-mono text-slate-600">
                [10:42:15] DB_SYNC: Successful
              </div>
              <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-xs font-mono text-red-500">
                [10:39:01] AUTH_ERROR: Invalid token signature
              </div>
            </div>
            <button className="w-full py-2.5 bg-sky-50 text-sky-500 hover:bg-sky-100 rounded-lg text-sm font-medium transition-colors border border-sky-100">
              Tüm Logları Görüntüle
            </button>
          </div>

          {/* Card 2: Kritik Güvenlik Duvarı Ayarları */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5">
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide">Kritik Güvenlik Duvarı Ayarları</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-lg">
                <span className="text-sm font-medium text-slate-700">Dış İstekleri Engelle</span>
                <div className="w-10 h-6 bg-emerald-400 rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 shadow-sm"></div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-lg">
                <span className="text-sm font-medium text-slate-700">Gelişmiş DDOS Koruması</span>
                <div className="w-10 h-6 bg-slate-200 rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 shadow-sm"></div>
                </div>
              </div>
            </div>
            <div className="pt-2">
              <button className="w-full py-2.5 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-medium transition-colors border border-slate-200">
                Güvenlik Kurallarını Kaydet
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
