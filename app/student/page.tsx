'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { Competition } from '@/lib/types/database';

export default function StudentDashboard() {
    const [user, setUser] = useState<any>(null);
    const [competitions, setCompetitions] = useState<Competition[]>([]);
    const [registeredEvents, setRegisteredEvents] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        checkUser();
        fetchCompetitions();
    }, []);

    const checkUser = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            router.push('/login');
            return;
        }
        setUser(user);
        setLoading(false);
    };

    const fetchCompetitions = async () => {
        const { data, error } = await supabase
            .from('comp_db')
            .select('*')
            .order('created_at', { ascending: false });

        if (!error && data) {
            setCompetitions(data);
        }
    };

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        router.push('/');
    };

    const handleRegister = async (compId: string) => {
        if (registeredEvents.includes(compId)) {
            alert('You are already registered for this event!');
            return;
        }

        // Here you would typically insert into student_db
        setRegisteredEvents([...registeredEvents, compId]);
        alert('Successfully registered for the event!');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900">
            {/* Navigation */}
            <nav className="backdrop-blur-sm bg-white/5 border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">CE</span>
                        </div>
                        <span className="text-white font-bold text-xl">Student Portal</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/calendar"
                            className="px-4 py-2 text-white/80 hover:text-white transition-colors"
                        >
                            Calendar
                        </Link>
                        <div className="flex items-center gap-3 px-4 py-2 bg-white/10 rounded-full">
                            <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-sm font-semibold">
                                    {user?.email?.[0].toUpperCase()}
                                </span>
                            </div>
                            <span className="text-white text-sm">{user?.email}</span>
                        </div>
                        <button
                            onClick={handleSignOut}
                            className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-200 rounded-lg transition-colors"
                        >
                            Sign Out
                        </button>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-12">
                {/* Welcome Section */}
                <div className="mb-12">
                    <h1 className="text-4xl font-bold text-white mb-2">
                        Welcome back, {user?.user_metadata?.full_name || 'Student'}! 👋
                    </h1>
                    <p className="text-white/70 text-lg">
                        Explore and register for upcoming college events and competitions
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/70 text-sm mb-1">Total Events</p>
                                <p className="text-3xl font-bold text-white">{competitions.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/70 text-sm mb-1">Registered</p>
                                <p className="text-3xl font-bold text-white">{registeredEvents.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/70 text-sm mb-1">Available</p>
                                <p className="text-3xl font-bold text-white">{competitions.length - registeredEvents.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Events List */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-6">Available Events</h2>

                    {competitions.length === 0 ? (
                        <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-12 text-center">
                            <p className="text-white/60 text-lg">No events available at the moment</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {competitions.map((comp) => (
                                <div
                                    key={comp.comp_id}
                                    className="group bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 hover:bg-white/15 transition-all duration-300 hover:scale-105"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-white mb-2">{comp.comp_name}</h3>
                                            {comp.comp_type && (
                                                <span className="inline-block px-3 py-1 bg-purple-500/30 text-purple-200 rounded-full text-sm">
                                                    {comp.comp_type}
                                                </span>
                                            )}
                                        </div>
                                        {registeredEvents.includes(comp.comp_id) && (
                                            <div className="flex items-center gap-1 text-green-400">
                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                <span className="text-sm font-semibold">Registered</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-2 mb-6">
                                        {comp.comp_hours && (
                                            <div className="flex items-center gap-2 text-white/70">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                <span className="text-sm">{comp.comp_hours} hours</span>
                                            </div>
                                        )}
                                        {comp.comp_method && (
                                            <div className="flex items-center gap-2 text-white/70">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                                <span className="text-sm">{comp.comp_method}</span>
                                            </div>
                                        )}
                                    </div>

                                    <button
                                        onClick={() => handleRegister(comp.comp_id)}
                                        disabled={registeredEvents.includes(comp.comp_id)}
                                        className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${registeredEvents.includes(comp.comp_id)
                                                ? 'bg-gray-500/30 text-gray-400 cursor-not-allowed'
                                                : 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:shadow-lg hover:shadow-purple-500/50'
                                            }`}
                                    >
                                        {registeredEvents.includes(comp.comp_id) ? 'Already Registered' : 'Register Now'}
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
