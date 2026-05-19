'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [latency, setLatency] = useState(0);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutCountdown, setLockoutCountdown] = useState(0);
  const router = useRouter();

  useEffect(() => {
    setLatency(Math.floor(Math.random() * (60 - 30 + 1)) + 30);
  }, []);

  useEffect(() => {
    if (lockoutCountdown > 0) {
      const timer = setInterval(() => {
        setLockoutCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (lockoutCountdown === 0 && failedAttempts >= 3) {
      setFailedAttempts(0);
    }
  }, [lockoutCountdown, failedAttempts]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lockoutCountdown > 0) return;
    setError('');
    setLoading(true);
    const startTime = performance.now();

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const endTime = performance.now();
      setLatency(Math.floor(endTime - startTime));

      const data = await res.json();

      if (res.ok) {
        setFailedAttempts(0);
        router.push('/dashboard');
      } else {
        const newAttempts = failedAttempts + 1;
        setFailedAttempts(newAttempts);
        if (newAttempts >= 3) {
          setLockoutCountdown(30);
        }
        setError(data.error || 'Giriş başarısız');
      }
    } catch (err) {
      const endTime = performance.now();
      setLatency(Math.floor(endTime - startTime));
      setError('Beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-800 p-6 font-sans relative">
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 text-slate-400 font-mono text-xs text-right">
        Sunucu Durumu: Aktif &bull; Gecikme: {latency}ms &bull; TLS 1.3
      </div>
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl p-8 shadow-[0_4px_20px_-4px_rgba(14,165,233,0.1)] space-y-8">

        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center border border-sky-100">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
              </svg>
            </div>
          </div>
          <h2 className="text-lg font-semibold text-slate-800 tracking-tight">
            SYSTEM ACCESS GATEWAY
          </h2>
          <p className="text-sm text-sky-600 font-medium tracking-wide uppercase">
            Authentication Portal
          </p>
        </div>

        {lockoutCountdown > 0 && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600 text-center font-medium shadow-sm">
            [GÜVENLİK ALARMI]: Çok fazla hatalı deneme yapıldı. Sistem {lockoutCountdown} saniye boyunca kilitlenmiştir.
          </div>
        )}

        <form className="space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-600" htmlFor="email">
                E-posta Adresi
              </label>
              <input
                id="email"
                type="email"
                required
                className="block w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-colors duration-200 shadow-sm"
                placeholder="ornek@sistem.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-600" htmlFor="password">
                Şifre
              </label>
              <input
                id="password"
                type="password"
                required
                className="block w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-colors duration-200 shadow-sm"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600 text-center font-medium">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || lockoutCountdown > 0}
            className="w-full py-2.5 px-4 rounded-lg text-sm font-medium text-white bg-sky-600 hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            {loading ? 'Doğrulanıyor...' : lockoutCountdown > 0 ? `Kilitli (${lockoutCountdown}s)` : 'Giriş Yap'}
          </button>
        </form>
      </div>
    </div>
  );
}
