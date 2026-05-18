'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User } from '@/types';

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          setUser(data);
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
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
    } catch (error) {
      console.error('Logout failed', error);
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
    <div className="min-h-screen bg-slate-50 text-slate-800 p-6 sm:p-12 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">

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
                <p className="text-sm text-slate-800 font-medium">{user.name}</p>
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
              <button className="px-4 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 transition-colors shadow-sm">
                Profili Düzenle
              </button>
              <button className="px-4 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 transition-colors shadow-sm">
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
    </div>
  );
}
