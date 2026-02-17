'use client';

import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ThemeToggle } from '@/components/theme-toggle';

interface Competition {
    comp_id: string;
    comp_name: string;
    comp_type: string;
    comp_hours: number;
    comp_method: string;
    event_date: string;
    start_time: string;
    end_time: string;
    description: string;
}

export default function StudentDashboard() {
    const [user, setUser] = useState<any>(null);
    const [competitions, setCompetitions] = useState<Competition[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                router.push('/login');
                return;
            }
            setUser(user);
            fetchCompetitions();
        };
        checkUser();
    }, [router, supabase]);

    const fetchCompetitions = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('comp_db')
            .select('*')
            .order('event_date', { ascending: true });

        if (!error && data) {
            setCompetitions(data);
        }
        setLoading(false);
    };

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        router.push('/login');
    };

    const categories = ['All', 'Hackathon', 'Ideathon', 'Technical'];
    const filteredComps = selectedCategory === 'All'
        ? competitions
        : competitions.filter(c => c.comp_type === selectedCategory);

    return (
        <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#0F172A] transition-colors duration-300 font-sans">
            {/* Sidebar (Desktop) */}
            <aside className="fixed left-0 top-0 bottom-0 w-72 bg-white dark:bg-slate-900 border-r border-gray-100 dark:border-slate-800 hidden xl:flex flex-col z-50">
                <div className="p-8">
                    <Link href="/" className="flex items-center gap-2 group mb-12">
                        <div className="w-10 h-10 bg-[#FF8C42] rounded-full flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
                            <span className="text-white font-bold text-xl lowercase">c</span>
                        </div>
                        <span className="text-[#1A1A1A] dark:text-white font-extrabold text-xl tracking-tight">Rubrix.io</span>
                    </Link>

                    <nav className="space-y-2">
                        {[
                            { name: 'Dashboard', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
                            { name: 'Calendar', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', href: '/calendar' },
                            { name: 'My Events', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
                            { name: 'Profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' }
                        ].map((item) => (
                            <Link
                                key={item.name}
                                href={item.href || '#'}
                                className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all ${item.name === 'Dashboard' ? 'bg-[#FF8C42] text-white shadow-lg shadow-orange-500/20' : 'text-gray-400 hover:text-gray-600 dark:hover:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'}`}
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} /></svg>
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="mt-auto p-8 border-t border-gray-50 dark:border-slate-800">
                    <button
                        onClick={handleSignOut}
                        className="flex items-center gap-4 px-4 py-3.5 w-full rounded-2xl font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="xl:ml-72 p-6 md:p-10">
                {/* Header */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-3xl font-black text-[#1A1A1A] dark:text-white tracking-tighter mb-2">
                            Hi, {user?.email?.split('@')[0]} 👋
                        </h1>
                        <p className="text-gray-500 dark:text-slate-400 font-medium">
                            Ready to discover your next challenge? We have {competitions.length} active events.
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        <div className="flex items-center gap-4 p-2 pl-4 pr-3 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-[22px] shadow-sm">
                            <div className="text-right">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">Student</p>
                                <p className="text-sm font-black text-[#1A1A1A] dark:text-white truncate max-w-[120px]">{user?.email}</p>
                            </div>
                            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-500/20 rounded-[14px] flex items-center justify-center">
                                <span className="text-[#FF8C42] font-black">{user?.email?.[0].toUpperCase()}</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-3 mb-10 text-nowrap overflow-x-auto pb-2 scrollbar-none">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-8 py-3.5 rounded-[20px] font-bold text-sm transition-all ${selectedCategory === cat ? 'bg-[#1A1A1A] dark:bg-white text-white dark:text-[#1A1A1A] shadow-xl shadow-gray-200 dark:shadow-none' : 'bg-white dark:bg-slate-900 text-gray-400 dark:text-slate-500 border border-transparent hover:border-gray-100 dark:hover:border-slate-800 hover:text-gray-600 dark:hover:text-slate-300'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Content Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="bg-white dark:bg-slate-900 rounded-[32px] h-[400px] border border-gray-100 dark:border-slate-800 animate-pulse" />
                        ))}
                    </div>
                ) : filteredComps.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredComps.map((comp) => (
                            <div key={comp.comp_id} className="group bg-white dark:bg-slate-900 rounded-[32px] border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:shadow-orange-100/20 dark:hover:shadow-none hover:-translate-y-2 transition-all duration-500 overflow-hidden flex flex-col">
                                <div className="p-8 pb-0">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${comp.comp_type === 'Hackathon' ? 'bg-orange-100 dark:bg-orange-500/10 text-orange-600' : comp.comp_type === 'Ideathon' ? 'bg-cyan-100 dark:bg-cyan-500/10 text-cyan-600' : 'bg-purple-100 dark:bg-purple-500/10 text-purple-600'}`}>
                                            {comp.comp_type}
                                        </div>
                                        <div className="text-gray-300 dark:text-slate-700 font-bold text-xs uppercase tracking-widest">
                                            {comp.comp_method}
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-black text-[#1A1A1A] dark:text-white leading-[1.2] mb-4 line-clamp-2">
                                        {comp.comp_name}
                                    </h3>
                                    <p className="text-gray-500 dark:text-slate-400 font-medium text-sm line-clamp-3 mb-8 leading-relaxed">
                                        {comp.description || 'No description provided. Click details to learn more about this exciting opportunity.'}
                                    </p>
                                </div>

                                <div className="mt-auto p-8 pt-0">
                                    <div className="grid grid-cols-2 gap-4 mb-8">
                                        <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-2xl border border-gray-50 dark:border-slate-800/50">
                                            <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Event Date</p>
                                            <p className="text-sm font-bold text-[#1A1A1A] dark:text-white">{comp.event_date ? new Date(comp.event_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'TBA'}</p>
                                        </div>
                                        <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-2xl border border-gray-50 dark:border-slate-800/50">
                                            <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Time</p>
                                            <p className="text-sm font-bold text-[#1A1A1A] dark:text-white">{comp.start_time?.slice(0, 5) || 'TBA'}</p>
                                        </div>
                                    </div>

                                    <button className="w-full py-4 bg-[#1A1A1A] dark:bg-white text-white dark:text-[#1A1A1A] font-black rounded-[20px] transition-all hover:bg-[#FF8C42] dark:hover:bg-[#FF8C42] hover:text-white transform group-hover:scale-[1.02]">
                                        Register Now
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-900 rounded-[40px] border border-dashed border-gray-200 dark:border-slate-800">
                        <div className="w-20 h-20 bg-gray-50 dark:bg-slate-800 rounded-3xl flex items-center justify-center mb-6">
                            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </div>
                        <h3 className="text-xl font-black text-[#1A1A1A] dark:text-white mb-2">No events found</h3>
                        <p className="text-gray-500 dark:text-slate-400 font-medium tracking-tight">Try selecting a different category or check back later.</p>
                    </div>
                )}
            </main>
        </div>
    );
}
