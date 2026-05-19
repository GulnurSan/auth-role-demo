'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User } from '@/types';

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);
  const [editName, setEditName] = useState('');
  const [is2FA, setIs2FA] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [latency, setLatency] = useState(0);
  
  const router = useRouter();

  useEffect(() => {
    setLatency(Math.floor(Math.random() * (60 - 30 + 1)) + 30);
  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          setUser(data);
          setEditName(data.name);
          setIs2FA(!!data.is2FAEnabled);
        } else {
          router.push('/login');
        }
      } catch (error) {
        router.push('/login');
      }
    };
    fetchUser();
  }, [router]);

  const handleLogout = async () => {
    const startTime = performance.now();
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      const endTime = performance.now();
      setLatency(Math.floor(endTime - startTime));
      router.push('/login');
    } catch (error) {
      const endTime = performance.now();
      setLatency(Math.floor(endTime - startTime));
      console.error('Logout failed', error);
    }
  };

  const handleSaveProfile = async () => {
    const startTime = performance.now();
    try {
      const res = await fetch('/api/auth/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: editName })
      });
      const endTime = performance.now();
      setLatency(Math.floor(endTime - startTime));

      if (res.ok) {
        const { user: updatedUser } = await res.json();
        setUser(updatedUser);
        setIsProfileModalOpen(false);
      }
    } catch (e) {
      const endTime = performance.now();
      setLatency(Math.floor(endTime - startTime));
      console.error(e);
    }
  };

  const handleSaveSecurity = async () => {
    const startTime = performance.now();
    try {
      const res = await fetch('/api/auth/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is2FAEnabled: is2FA })
      });
      const endTime = performance.now();
      setLatency(Math.floor(endTime - startTime));

      if (res.ok) {
        const { user: updatedUser } = await res.json();
        setUser(updatedUser);
        setIsSecurityModalOpen(false);
        setToastMessage('Güvenlik ayarları başarıyla güncellendi');
        setTimeout(() => setToastMessage(''), 3000);
      }
    } catch (e) {
      const endTime = performance.now();
      setLatency(Math.floor(endTime - startTime));
      console.error(e);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-t-2 border-sky-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-6 sm:p-12 font-sans relative">
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 text-slate-400 font-mono text-xs text-right">
        Sunucu Durumu: Aktif &bull; Gecikme: {latency}ms &bull; TLS 1.3
      </div>
      <div className="max-w-4xl mx-auto space-y-8 mt-8 sm:mt-0">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-800 tracking-tight">
              Sistem Paneli
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Güvenli alana hoş geldiniz, {user.name.split(' ')[0]}.
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm font-medium text-red-500 hover:text-red-400 transition-colors duration-200"
          >
            Güvenli Çıkış
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Sistem Durumu */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-[0_2px_10px_-4px_rgba(14,165,233,0.1)]">
            <h3 className="text-sm font-medium text-slate-500 mb-5">Sistem Durumu</h3>
            <div className="flex items-center space-x-3 bg-slate-50 border border-slate-100 rounded-lg p-4">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </div>
              <span className="text-sm text-slate-700 font-medium">Tüm Sistemler Aktif</span>
            </div>
          </div>

          {/* Card 2: Kullanıcı Profiliniz (span 2 cols) */}
          <div className="md:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-[0_2px_10px_-4px_rgba(14,165,233,0.1)] space-y-6">
            <h3 className="text-sm font-medium text-slate-500">Kullanıcı Profiliniz</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">Tam İsim</p>
                <div className="flex items-center gap-2">
                  <p className="text-sm text-slate-800 font-medium">{user.name}</p>
                  {user.is2FAEnabled && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-sky-50 text-sky-500 border border-sky-100 uppercase tracking-wider">
                      <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                      Güvenli
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">E-posta Adresi</p>
                <p className="text-sm text-slate-800 font-medium">{user.email}</p>
              </div>

              <div className="sm:col-span-2 space-y-2 pt-2 border-t border-slate-100">
                <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">Yetki Seviyesi</p>
                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold tracking-wide ${user.role === 'ADMIN'
                  ? 'bg-sky-50 text-sky-700 border border-sky-100'
                  : 'bg-slate-100 text-slate-700 border border-slate-200'
                  }`}>
                  {user.role}
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: Yönetim İşlemleri */}
          <div className="md:col-span-3 bg-white border border-slate-200 rounded-xl p-6 shadow-[0_2px_10px_-4px_rgba(14,165,233,0.1)]">
            <h3 className="text-sm font-medium text-slate-500 mb-5">Hızlı İşlemler</h3>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => setIsProfileModalOpen(true)} className="px-4 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 transition-colors shadow-sm">
                Profili Düzenle
              </button>
              <button onClick={() => setIsSecurityModalOpen(true)} className="px-4 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 transition-colors shadow-sm">
                Güvenlik Ayarları
              </button>
              {user.role === 'ADMIN' && (
                <Link
                  href="/dashboard/admin-settings"
                  className="inline-block px-4 py-2.5 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg text-sm font-medium text-sky-500 transition-colors shadow-sm"
                >
                  Sistem Ayarları
                </Link>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Profile Modal */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/20 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-sm overflow-hidden border border-slate-200">
            <div className="p-6 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-slate-700">Profili Düzenle</h3>
                <button onClick={() => setIsProfileModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
              </div>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-600">İsim</label>
                  <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400/20 focus:border-sky-400 transition-colors" />
                </div>
              </div>
              <button onClick={handleSaveProfile} className="w-full py-2.5 bg-sky-400 hover:bg-sky-500 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
                Kaydet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Security Modal */}
      {isSecurityModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/20 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-sm overflow-hidden border border-slate-200">
            <div className="p-6 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-slate-700">Güvenlik Ayarları</h3>
                <button onClick={() => setIsSecurityModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
              </div>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-600">Mevcut Şifre</label>
                  <input type="password" placeholder="••••••••" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400/20 focus:border-sky-400 transition-colors" />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-600">Yeni Şifre</label>
                  <input type="password" placeholder="••••••••" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400/20 focus:border-sky-400 transition-colors" />
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm font-medium text-slate-700">İki Faktörlü Doğrulama (2FA)</span>
                  <div onClick={() => setIs2FA(!is2FA)} className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors ${is2FA ? 'bg-sky-400' : 'bg-slate-200'}`}>
                    <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform shadow-sm ${is2FA ? 'translate-x-5' : 'translate-x-1'}`}></div>
                  </div>
                </div>
              </div>
              <button onClick={handleSaveSecurity} className="w-full py-2.5 bg-sky-400 hover:bg-sky-500 text-white rounded-lg text-sm font-medium transition-colors shadow-sm">
                Değişiklikleri Kaydet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-slate-800 text-white px-6 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2 animate-in slide-in-from-bottom-5">
          <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
          {toastMessage}
        </div>
      )}

    </div>
  );
}
