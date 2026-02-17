'use client';

import { useEffect, useState, useMemo } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { Competition } from '@/lib/types/database';
import { ThemeToggle } from '@/components/theme-toggle';

export default function CalendarPage() {
    const [user, setUser] = useState<any>(null);
    const [competitions, setCompetitions] = useState<Competition[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedCategory, setSelectedCategory] = useState('All Event');
    const [currentTime, setCurrentTime] = useState(new Date());

    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        checkUser();
        fetchCompetitions();
        const timer = setInterval(() => setCurrentTime(new Date()), 60000);
        return () => clearInterval(timer);
    }, []);

    const checkUser = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            router.push('/login');
            return;
        }
        setUser(user);

        const { data: adminData } = await supabase
            .from('admin_db')
            .select('admin_id')
            .eq('admin_gmail', user.email)
            .single();

        setIsAdmin(!!adminData);
        setLoading(false);
    };

    const fetchCompetitions = async () => {
        const { data, error } = await supabase
            .from('comp_db')
            .select('*')
            .order('event_date', { ascending: true });

        if (!error && data) {
            setCompetitions(data);
        }
    };

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const weekDays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        return {
            daysInMonth: lastDay.getDate(),
            startingDayOfWeek: firstDay.getDay()
        };
    };

    const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);

    const startOfWeek = useMemo(() => {
        const date = new Date(currentDate);
        const diff = date.getDate() - date.getDay() + (date.getDay() === 0 ? -6 : 1);
        return new Date(date.setDate(diff));
    }, [currentDate]);

    const weekDaysArray = useMemo(() => {
        const days = [];
        for (let i = 0; i < 7; i++) {
            const day = new Date(startOfWeek);
            day.setDate(startOfWeek.getDate() + i);
            days.push(day);
        }
        return days;
    }, [startOfWeek]);

    const timeSlots = Array.from({ length: 17 }, (_, i) => i + 8);

    const getEventColor = (type: string) => {
        switch (type?.toLowerCase()) {
            case 'hackathon': return 'border-purple-500 bg-purple-500/10 text-purple-700 dark:text-purple-200';
            case 'ideathon': return 'border-cyan-500 bg-cyan-500/10 text-cyan-700 dark:text-cyan-200';
            case 'technical': return 'border-blue-500 bg-blue-500/10 text-blue-700 dark:text-blue-200';
            default: return 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-200';
        }
    };

    const filteredEvents = competitions.filter(event =>
        selectedCategory === 'All Event' || event.comp_type === selectedCategory
    );

    const getEventsForDay = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const dateStr = `${year}-${month}-${day}`;
        return filteredEvents.filter(event => event.event_date === dateStr);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#0F172A] flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-gray-200 dark:border-white/20 border-t-orange-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#0F172A] text-gray-900 dark:text-white flex font-sans transition-colors duration-300">
            {/* Sidebar */}
            <aside className="w-80 border-r border-gray-100 dark:border-white/5 flex flex-col p-8 space-y-8 overflow-y-auto hidden lg:flex bg-white dark:bg-slate-900 shadow-sm transition-colors">
                <Link href="/" className="flex items-center gap-2 group mb-4">
                    <div className="w-10 h-10 bg-[#FF8C42] rounded-full flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
                        <span className="text-white font-bold text-xl lowercase">c</span>
                    </div>
                    <span className="text-[#1A1A1A] dark:text-white font-extrabold text-xl tracking-tight">Rubrix.io</span>
                </Link>

                <div className="space-y-4 pt-4">
                    <div className="flex justify-between items-center px-1">
                        <h3 className="text-sm font-black uppercase tracking-widest text-[#1A1A1A] dark:text-white">{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
                        <div className="flex gap-1">
                            <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))} className="p-1 hover:text-orange-500 transition-colors">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                            <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))} className="p-1 hover:text-orange-500 transition-colors">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-[10px] text-center font-black text-gray-400">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <div key={`${d}-${i}`} className="py-2 tracking-widest">{d}</div>)}
                        {Array.from({ length: startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1 }).map((_, i) => <div key={i} />)}
                        {Array.from({ length: daysInMonth }).map((_, i) => {
                            const day = i + 1;
                            const isToday = day === new Date().getDate() && currentDate.getMonth() === new Date().getMonth();
                            return (
                                <div key={day} className={`py-2 rounded-[10px] font-bold text-xs transition-all ${isToday ? 'bg-[#FF8C42] text-white shadow-lg shadow-orange-500/20' : 'text-gray-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-orange-500'}`}>
                                    {day}
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-gray-400 tracking-[0.2em] uppercase px-1">EVENT TYPES</h4>
                    <div className="space-y-3">
                        {['Hackathon', 'Ideathon', 'Technical'].map(cat => (
                            <div key={cat} className="flex justify-between items-center text-sm px-1">
                                <div className="flex items-center gap-3">
                                    <div className={`w-2.5 h-2.5 rounded-full ${cat === 'Hackathon' ? 'bg-purple-500' : cat === 'Ideathon' ? 'bg-cyan-500' : 'bg-blue-500'}`} />
                                    <span className="text-gray-600 dark:text-slate-300 font-bold">{cat}</span>
                                </div>
                                <div className="h-1 w-16 bg-gray-50 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div className={`h-full ${cat === 'Hackathon' ? 'bg-purple-500' : cat === 'Ideathon' ? 'bg-cyan-500' : 'bg-blue-500'} opacity-30`} style={{ width: '40%' }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-4 flex-1">
                    <h4 className="text-[10px] font-black text-gray-400 tracking-[0.2em] uppercase px-1">UPCOMING</h4>
                    <div className="space-y-3">
                        {competitions.slice(0, 3).map(event => (
                            <div key={event.comp_id} className="bg-gray-50 dark:bg-slate-800/50 p-5 rounded-[24px] border border-gray-100 dark:border-slate-800 hover:shadow-lg hover:shadow-orange-100/20 dark:hover:shadow-none hover:-translate-y-1 transition-all cursor-pointer group">
                                <div className="flex justify-between items-start mb-3">
                                    <h5 className="font-black text-sm text-[#1A1A1A] dark:text-white line-clamp-1 leading-tight">{event.comp_name}</h5>
                                    <div className={`w-1.5 h-3 rounded-full ${getEventColor(event.comp_type || '').split(' ')[0].replace('border-', 'bg-')}`} />
                                </div>
                                <p className="text-[10px] font-black text-orange-500 tracking-wider uppercase">{event.start_time?.slice(0, 5)} - {event.end_time?.slice(0, 5)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 transition-colors">
                <header className="h-24 border-b border-gray-100 dark:border-white/5 flex items-center justify-between px-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl sticky top-0 z-20">
                    <div>
                        <h2 className="text-3xl font-black text-[#1A1A1A] dark:text-white tracking-tighter">Event Calendar.</h2>
                    </div>

                    <div className="flex items-center gap-10">
                        <div className="hidden md:flex gap-8 text-sm font-bold">
                            {['All Event', 'Hackathon', 'Ideathon'].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setSelectedCategory(tab)}
                                    className={`relative py-1 transition-all ${selectedCategory === tab ? 'text-[#1A1A1A] dark:text-white after:absolute after:bottom-[-2px] after:left-0 after:right-0 after:h-[2px] after:bg-[#FF8C42]' : 'text-gray-400 hover:text-orange-500'}`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-4">
                            <ThemeToggle />
                            {isAdmin && (
                                <Link href="/admin" className="bg-[#1A1A1A] dark:bg-white text-white dark:text-[#1A1A1A] px-6 py-2.5 rounded-2xl text-sm font-black shadow-lg shadow-gray-200 dark:shadow-none hover:bg-orange-500 dark:hover:bg-orange-500 hover:text-white transition-all transform active:scale-95 flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6v6m0 0v6m0-6h6m-6 0H6" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    Add
                                </Link>
                            )}
                            <Link href={isAdmin ? "/admin" : "/student"} className="p-2.5 bg-gray-50 dark:bg-slate-800 hover:bg-white dark:hover:bg-slate-700 rounded-xl border border-gray-100 dark:border-slate-800 transition-all group">
                                <svg className="w-5 h-5 text-gray-400 group-hover:text-orange-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                            </Link>
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-auto p-10 custom-scrollbar bg-[#FDFDFD] dark:bg-[#0a0a0b]/40">
                    <div className="min-w-[1000px] bg-white dark:bg-[#111113] rounded-[40px] border border-gray-100 dark:border-white/5 overflow-hidden shadow-2xl shadow-gray-100/50 dark:shadow-none">
                        <div className="grid grid-cols-8 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/5">
                            <div className="p-6 text-[10px] text-gray-400 font-black border-r border-gray-100 dark:border-white/5 flex items-center justify-center tracking-widest">GMT+5:30</div>
                            {weekDaysArray.map((day, i) => (
                                <div key={i} className={`p-6 text-center border-r border-gray-100 dark:border-white/5 last:border-0 ${day.toDateString() === new Date().toDateString() ? 'bg-orange-500/5' : ''}`}>
                                    <div className="text-[10px] text-gray-400 dark:text-slate-500 font-black uppercase mb-1 tracking-widest">{weekDays[day.getDay()]}</div>
                                    <div className={`text-2xl font-black ${day.toDateString() === new Date().toDateString() ? 'text-orange-500' : 'text-[#1A1A1A] dark:text-white'}`}>{day.getDate()}</div>
                                </div>
                            ))}
                        </div>

                        <div className="relative">
                            {timeSlots.map(hour => (
                                <div key={hour} className="grid grid-cols-8 border-b border-gray-50 dark:border-white/5 min-h-[120px] last:border-0">
                                    <div className="p-6 text-[10px] text-gray-400 dark:text-slate-600 font-black border-r border-gray-100 dark:border-white/5 flex justify-center items-start pt-4 tracking-widest">
                                        {hour === 12 ? '12 PM' : hour > 12 ? `${hour - 12} PM` : `${hour} AM`}
                                    </div>
                                    {weekDaysArray.map((day, i) => {
                                        const events = getEventsForDay(day).filter(e => parseInt(e.start_time?.split(':')[0] || '0') === hour);
                                        return (
                                            <div key={i} className="p-0 border-r border-gray-50 dark:border-white/5 last:border-0 relative h-[120px]">
                                                {events.map(event => {
                                                    const startMin = parseInt(event.start_time?.split(':')[1] || '0');
                                                    const startH = parseInt(event.start_time?.split(':')[0] || '0');
                                                    const endH = parseInt(event.end_time?.split(':')[0] || '0');
                                                    const endMin = parseInt(event.end_time?.split(':')[1] || '0');
                                                    const durationMin = (endH * 60 + endMin) - (startH * 60 + startMin);
                                                    const heightPx = (durationMin / 60) * 120;
                                                    const topPx = (startMin / 60) * 120;

                                                    return (
                                                        <div
                                                            key={event.comp_id}
                                                            className={`p-4 rounded-[18px] border-l-[6px] shadow-xl ${getEventColor(event.comp_type || '')} absolute left-2 right-2 z-10 hover:z-20 hover:scale-[1.02] transition-all cursor-pointer group flex flex-col`}
                                                            style={{ top: `${topPx}px`, height: `${heightPx - 4}px`, minHeight: '50px' }}
                                                        >
                                                            <div className="flex justify-between items-start mb-2">
                                                                <h6 className="font-black text-xs leading-tight group-hover:underline uppercase tracking-tight">{event.comp_name}</h6>
                                                            </div>
                                                            <p className="text-[10px] font-black opacity-60 tracking-widest mt-auto mb-1">
                                                                {event.start_time?.slice(0, 5)} - {event.end_time?.slice(0, 5)}
                                                            </p>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        );
                                    })}
                                </div>
                            ))}

                            {(() => {
                                const now = new Date();
                                const hour = now.getHours();
                                const minutes = now.getMinutes();
                                if (hour >= 8 && hour < 25) {
                                    const topOffset = (hour - 8) * 120 + (minutes / 60) * 120;
                                    return (
                                        <div className="absolute left-0 right-0 border-t-2 border-[#FF8C42] border-dashed z-30 pointer-events-none flex items-center" style={{ top: `${topOffset}px` }}>
                                            <div className="bg-[#FF8C42] text-white text-[10px] font-black px-3 py-1 rounded-full ml-12 shadow-lg shadow-orange-500/30 tracking-widest">
                                                {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                            <div className="w-2.5 h-2.5 bg-[#FF8C42] rounded-full -ml-1.5 shadow-lg shadow-orange-500/50" />
                                        </div>
                                    );
                                }
                                return null;
                            })()}
                        </div>
                    </div>
                </div>
            </main>

            <style jsx global>{`
                .custom-scrollbar::-webkit-scrollbar { width: 8px; height: 8px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0, 0, 0, 0.05); border-radius: 10px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(0, 0, 0, 0.1); }
                .dark .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.05); }
                .dark .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.1); }
            `}</style>
        </div>
    );
}
