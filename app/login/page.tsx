'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';

export default function LoginPage() {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);
    const router = useRouter();
    const supabase = createClient();

    const handleEmailSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError(null);
            setMessage(null);

            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) throw error;

            if (data.user) {
                const { data: adminData, error: adminError } = await supabase
                    .from('admin_db')
                    .select('admin_id')
                    .eq('admin_gmail', data.user.email)
                    .single();

                const redirectPath = (adminData && !adminError) ? '/admin' : '/student';
                const userType = (adminData && !adminError) ? 'admin' : 'student';

                setMessage(`Welcome back! Redirecting to ${userType} dashboard...`);
                setTimeout(() => {
                    router.push(redirectPath);
                    router.refresh();
                }, 1000);
            }
        } catch (error: any) {
            setError(error.message || 'An error occurred during sign in');
            setLoading(false);
        }
    };

    const handleEmailSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError(null);
            setMessage(null);

            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    emailRedirectTo: `${window.location.origin}/auth/callback`,
                },
            });

            if (error) throw error;

            if (data.user) {
                setMessage('Account created! You can now sign in.');
                setIsSignUp(false);
                setPassword('');
            }
        } catch (error: any) {
            setError(error.message || 'An error occurred during sign up');
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#0F172A] selection:bg-orange-200 transition-colors duration-300 relative overflow-hidden flex items-center justify-center font-sans">
            {/* Background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-200/20 dark:bg-orange-900/10 rounded-full blur-3xl animate-blob" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-3xl animate-blob animation-delay-2000" />
            </div>

            {/* Top Navigation */}
            <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-50">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-[#FF8C42] rounded-full flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
                        <span className="text-white font-bold text-xl lowercase">c</span>
                    </div>
                </Link>
                <ThemeToggle />
            </div>

            {/* Login Container */}
            <div className="relative z-10 w-full max-w-lg mx-4">
                <div className="bg-white dark:bg-slate-900 rounded-[40px] shadow-2xl shadow-orange-100/20 dark:shadow-none border border-gray-100 dark:border-slate-800 p-10 md:p-16">
                    {/* Header */}
                    <div className="mb-10">
                        <h1 className="text-4xl font-black text-[#1A1A1A] dark:text-white tracking-tighter mb-4">
                            {isSignUp ? 'Join Rubrix.' : 'Welcome back.'}
                        </h1>
                        <p className="text-gray-500 dark:text-slate-400 font-medium">
                            {isSignUp ? 'Start managing your events in a fun and rewarding way.' : 'Log in to your account and get started managing your task.'}
                        </p>
                    </div>

                    {/* Feedback Messages */}
                    {error && (
                        <div className="mb-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 rounded-2xl flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-red-500" />
                            <p className="text-red-700 dark:text-red-300 text-sm font-semibold">{error}</p>
                        </div>
                    )}
                    {message && (
                        <div className="mb-8 p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-900/30 rounded-2xl flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-orange-500" />
                            <p className="text-orange-700 dark:text-orange-300 text-sm font-semibold">{message}</p>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={isSignUp ? handleEmailSignUp : handleEmailSignIn} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 dark:text-slate-300 uppercase tracking-widest ml-1">Email Address</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-6 py-4 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500/50 transition-all font-medium"
                                placeholder="name@company.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 dark:text-slate-300 uppercase tracking-widest ml-1">Password</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-6 py-4 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500/50 transition-all font-medium"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-5 bg-[#FF8C42] text-white text-lg font-bold rounded-[22px] shadow-xl shadow-orange-500/30 hover:bg-[#E66B35] transition-all hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
                        >
                            {loading && <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                            <span>{isSignUp ? 'Create Account' : 'Sign In'}</span>
                        </button>
                    </form>

                    {/* Toggle */}
                    <div className="mt-8 text-center">
                        <p className="text-gray-500 dark:text-slate-500 font-medium">
                            {isSignUp ? 'Already have an account?' : "Don't have an account?"}
                            <button
                                onClick={() => {
                                    setIsSignUp(!isSignUp);
                                    setError(null);
                                    setMessage(null);
                                }}
                                className="ml-2 text-[#FF8C42] font-bold hover:underline"
                            >
                                {isSignUp ? 'Sign In' : 'Sign Up'}
                            </button>
                        </p>
                    </div>
                </div>

                {/* Footer Link */}
                <div className="mt-10 text-center">
                    <Link href="/" className="text-gray-400 hover:text-[#FF8C42] font-semibold flex items-center justify-center gap-2 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10 19l-7-7m0 0l7-7m-7 7h18" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>
                        Back to landing
                    </Link>
                </div>
            </div>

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
