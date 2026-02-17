'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { ThemeToggle } from '@/components/theme-toggle';

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#0F172A] selection:bg-orange-200 transition-colors duration-300">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-[#FF8C42] rounded-full flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
              <span className="text-white font-bold text-xl lowercase">c</span>
            </div>
            <span className="text-[#1A1A1A] dark:text-white font-extrabold text-xl tracking-tight">Rubrix.io</span>
          </Link>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link href="/login" className="px-4 py-2 text-sm font-semibold text-gray-600 dark:text-slate-300 hover:text-[#FF8C42] dark:hover:text-orange-400 transition-colors">
              Sign In
            </Link>
            <Link
              href="/login"
              className="px-8 py-3 bg-white dark:bg-slate-800 text-gray-800 dark:text-white text-sm font-bold rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-lg transition-all active:scale-95"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-yellow-200/40 dark:bg-yellow-900/10 rounded-full blur-3xl animate-blob -z-10" />
        <div className="absolute top-40 right-10 w-80 h-80 bg-orange-100/40 dark:bg-orange-900/10 rounded-full blur-3xl animate-blob animation-delay-2000 -z-10" />

        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-7xl md:text-[100px] font-black text-[#1A1A1A] dark:text-white leading-[0.95] mb-10 tracking-tighter">
            Manage Your <br />
            <span className="text-[#1A1A1A] dark:text-orange-400">Event.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-gray-500 dark:text-slate-400 font-medium leading-[1.6] mb-12">
            Rubrix boards, lists, and cards enable you to organize and prioritize your events in a fun, flexible, and rewarding way. Let&apos;s started 😉
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24">
            <Link
              href="/login"
              className="w-full sm:w-auto px-12 py-5 bg-[#FF8C42] text-white text-lg font-bold rounded-[22px] shadow-2xl shadow-orange-500/40 hover:bg-[#E66B35] transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center"
            >
              Get Started
            </Link>
            <Link
              href="/calendar"
              className="w-full sm:w-auto px-12 py-5 bg-white dark:bg-slate-800 text-[#555] dark:text-slate-300 text-lg font-bold rounded-[22px] shadow-xl shadow-gray-200/40 dark:shadow-none border border-gray-50 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700 transition-all active:scale-95 flex items-center justify-center"
            >
              Discover In Video
            </Link>
          </div>

          {/* Dashboard Mockup Placeholder */}
          <div className="relative mx-auto max-w-5xl group">
            <div className="absolute -inset-4 bg-gradient-to-r from-orange-100/30 to-purple-100/30 dark:from-orange-500/10 dark:to-purple-500/10 rounded-[40px] blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-70" />

            <div className="relative bg-white dark:bg-slate-900 rounded-[32px] shadow-2xl overflow-hidden border border-gray-100 dark:border-slate-800">
              {/* Mockup Header */}
              <div className="h-12 bg-gray-50/50 dark:bg-slate-800/50 border-b border-gray-100 dark:border-slate-800 flex items-center px-6 gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                  <div className="w-3 h-3 rounded-full bg-green-400/80" />
                </div>
              </div>

              {/* Mockup Content */}
              <div className="grid grid-cols-12 h-[500px]">
                <div className="col-span-3 border-r border-gray-50 dark:border-slate-800 p-6 space-y-6 hidden md:block">
                  <div className="w-full h-8 bg-gray-100 dark:bg-slate-800 rounded-lg animate-pulse" />
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-5 h-5 bg-gray-100 dark:bg-slate-800 rounded" />
                        <div className="w-24 h-4 bg-gray-50 dark:bg-slate-800 rounded" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="col-span-12 md:col-span-9 p-8">
                  <div className="flex justify-between items-start mb-10">
                    <div>
                      <div className="w-32 h-6 bg-gray-200 dark:bg-slate-700 rounded-lg mb-2" />
                      <div className="w-48 h-10 bg-gray-100 dark:bg-slate-800 rounded-xl" />
                    </div>
                    <div className="w-32 h-32 bg-orange-100/50 dark:bg-orange-500/10 rounded-full flex items-center justify-center">
                      <div className="w-20 h-20 bg-orange-200/50 dark:bg-orange-400/10 rounded-full" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="h-48 bg-gray-50 dark:bg-slate-800/50 rounded-2xl border border-dashed border-gray-200 dark:border-slate-700 flex items-center justify-center">
                      <div className="text-gray-300 dark:text-slate-600 text-sm italic">Hackathons Grid</div>
                    </div>
                    <div className="h-48 bg-gray-50 dark:bg-slate-800/50 rounded-2xl border border-dashed border-gray-200 dark:border-slate-700 flex items-center justify-center">
                      <div className="text-gray-300 dark:text-slate-600 text-sm italic">Ideathons Stats</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-48 p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-700 hidden lg:block animate-bounce shadow-orange-100/50 dark:shadow-none">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-500/20 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeWidth={2} /></svg>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 dark:text-slate-500 font-bold uppercase">Hackathon</p>
                  <p className="text-xs font-bold text-gray-700 dark:text-slate-300">12 Pending Tasks</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-10 top-20 w-48 p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-700 hidden lg:block animate-pulse shadow-purple-100/50 dark:shadow-none">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeWidth={2} /></svg>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 dark:text-slate-500 font-bold uppercase">Invitation</p>
                  <p className="text-xs font-bold text-gray-700 dark:text-slate-300">6 New Invites</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Preview */}
      <section className="py-20 bg-white dark:bg-slate-900 border-t border-gray-50 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-orange-100 dark:bg-orange-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeWidth={2} /></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">Unified Calendar</h3>
              <p className="text-gray-500 dark:text-slate-400 text-sm">Every hackathon, workshop, and deadline in one beautiful, color-coded weekly view.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeWidth={2} /></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">Smart Registration</h3>
              <p className="text-gray-500 dark:text-slate-400 text-sm">One-click registration for students and instant role verification for admins.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" strokeWidth={2} /></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">Admin Control</h3>
              <p className="text-gray-500 dark:text-slate-400 text-sm">Manage entries, track SAP IDs, and oversee event lifecycle with professional tools.</p>
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
                @keyframes blob {
                    0% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                    100% { transform: translate(0px, 0px) scale(1); }
                }
                .animate-blob {
                    animation: blob 7s infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
            `}</style>
    </div>
  );
}
