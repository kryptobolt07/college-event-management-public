'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { Competition } from '@/lib/types/database';

export default function CalendarPage() {
    const [user, setUser] = useState<any>(null);
    const [competitions, setCompetitions] = useState<Competition[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentDate, setCurrentDate] = useState(new Date());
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
            .order('created_at', { ascending: true });

        if (!error && data) {
            setCompetitions(data);
        }
    };

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        router.push('/');
    };

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        return { daysInMonth, startingDayOfWeek };
    };

    const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);

    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const previousMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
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
                        <span className="text-white font-bold text-xl">Event Calendar</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/student"
                            className="px-4 py-2 text-white/80 hover:text-white transition-colors"
                        >
                            Dashboard
                        </Link>
                        <Link
                            href="/admin"
                            className="px-4 py-2 text-white/80 hover:text-white transition-colors"
                        >
                            Admin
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
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Calendar */}
                    <div className="lg:col-span-2">
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6">
                            {/* Calendar Header */}
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-white">
                                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                                </h2>
                                <div className="flex gap-2">
                                    <button
                                        onClick={previousMonth}
                                        className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                                    >
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={nextMonth}
                                        className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                                    >
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Day Names */}
                            <div className="grid grid-cols-7 gap-2 mb-2">
                                {dayNames.map((day) => (
                                    <div key={day} className="text-center text-white/60 text-sm font-semibold py-2">
                                        {day}
                                    </div>
                                ))}
                            </div>

                            {/* Calendar Grid */}
                            <div className="grid grid-cols-7 gap-2">
                                {/* Empty cells for days before month starts */}
                                {Array.from({ length: startingDayOfWeek }).map((_, index) => (
                                    <div key={`empty-${index}`} className="aspect-square"></div>
                                ))}

                                {/* Days of the month */}
                                {Array.from({ length: daysInMonth }).map((_, index) => {
                                    const day = index + 1;
                                    const isToday =
                                        day === new Date().getDate() &&
                                        currentDate.getMonth() === new Date().getMonth() &&
                                        currentDate.getFullYear() === new Date().getFullYear();

                                    return (
                                        <div
                                            key={day}
                                            className={`aspect-square flex items-center justify-center rounded-lg transition-all ${isToday
                                                    ? 'bg-gradient-to-br from-pink-500 to-purple-600 text-white font-bold'
                                                    : 'bg-white/5 hover:bg-white/10 text-white/80'
                                                }`}
                                        >
                                            {day}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Upcoming Events */}
                    <div className="lg:col-span-1">
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6">
                            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                                Upcoming Events
                            </h3>

                            {competitions.length === 0 ? (
                                <p className="text-white/60 text-center py-8">No upcoming events</p>
                            ) : (
                                <div className="space-y-4">
                                    {competitions.slice(0, 5).map((comp) => (
                                        <div
                                            key={comp.comp_id}
                                            className="p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/10"
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <h4 className="text-white font-semibold mb-1 truncate">{comp.comp_name}</h4>
                                                    {comp.comp_type && (
                                                        <span className="inline-block px-2 py-1 bg-purple-500/30 text-purple-200 rounded text-xs mb-2">
                                                            {comp.comp_type}
                                                        </span>
                                                    )}
                                                    <div className="flex items-center gap-2 text-white/60 text-xs">
                                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                        {comp.comp_hours ? `${comp.comp_hours}h` : 'TBD'}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {competitions.length > 5 && (
                                <Link
                                    href="/student"
                                    className="mt-4 block text-center text-pink-400 hover:text-pink-300 text-sm font-semibold transition-colors"
                                >
                                    View all events →
                                </Link>
                            )}
                        </div>

                        {/* Quick Stats */}
                        <div className="mt-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6">
                            <h3 className="text-lg font-bold text-white mb-4">Quick Stats</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-white/70">Total Events</span>
                                    <span className="text-white font-bold">{competitions.length}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-white/70">This Month</span>
                                    <span className="text-white font-bold">{competitions.length}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-white/70">Registered</span>
                                    <span className="text-white font-bold">0</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
