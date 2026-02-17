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

export default function AdminDashboard() {
    const [user, setUser] = useState<any>(null);
    const [competitions, setCompetitions] = useState<Competition[]>([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [formData, setFormData] = useState({
        comp_name: '',
        comp_type: 'Hackathon',
        comp_hours: '',
        comp_method: 'Offline',
        event_date: new Date().toISOString().split('T')[0],
        start_time: '10:00',
        end_time: '12:00',
        description: '',
    });
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        const checkAdmin = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                router.push('/login');
                return;
            }

            const { data: adminData } = await supabase
                .from('admin_db')
                .select('admin_id')
                .eq('admin_gmail', user.email)
                .single();

            if (!adminData) {
                router.push('/student');
                return;
            }

            setUser(user);
            fetchCompetitions();
        };
        checkAdmin();
    }, [router, supabase]);

    const fetchCompetitions = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('comp_db')
            .select('*')
            .order('created_at', { ascending: false });

        if (!error && data) {
            setCompetitions(data);
        }
        setLoading(false);
    };

    const handleCreateEvent = async (e: React.FormEvent) => {
        e.preventDefault();
        const { error } = await supabase
            .from('comp_db')
            .insert([{
                ...formData,
                comp_hours: parseInt(formData.comp_hours) || 0
            }]);

        if (!error) {
            setShowCreateModal(false);
            setFormData({
                comp_name: '',
                comp_type: 'Hackathon',
                comp_hours: '',
                comp_method: 'Offline',
                event_date: new Date().toISOString().split('T')[0],
                start_time: '10:00',
                end_time: '12:00',
                description: '',
            });
            fetchCompetitions();
        }
    };

    const handleDeleteEvent = async (id: string) => {
        if (confirm('Are you sure you want to delete this event?')) {
            const { error } = await supabase
                .from('comp_db')
                .delete()
                .eq('comp_id', id);

            if (!error) fetchCompetitions();
        }
    };

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        router.push('/login');
    };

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
                            { name: 'Admin Hub', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
                            { name: 'Calendar', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', href: '/calendar' },
                            { name: 'Users Control', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
                            { name: 'Analytics', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' }
                        ].map((item) => (
                            <Link
                                key={item.name}
                                href={item.href || '#'}
                                className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all ${item.name === 'Admin Hub' ? 'bg-[#FF8C42] text-white shadow-lg shadow-orange-500/20' : 'text-gray-400 hover:text-gray-600 dark:hover:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'}`}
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
                            Admin Dashboard.
                        </h1>
                        <p className="text-gray-500 dark:text-slate-400 font-medium">Control panel for managing events and college activities.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        <button
                            onClick={() => setShowCreateModal(true)}
                            className="bg-[#1A1A1A] dark:bg-white text-white dark:text-[#1A1A1A] px-8 py-3.5 rounded-[22px] font-black text-sm shadow-xl shadow-gray-200 dark:shadow-none hover:bg-[#FF8C42] dark:hover:bg-[#FF8C42] hover:text-white transition-all transform active:scale-95 flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                            Create Event
                        </button>
                    </div>
                </header>

                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {[
                        { label: 'Total Events', value: competitions.length, color: 'orange' },
                        { label: 'Active Tasks', value: 12, color: 'purple' },
                        { label: 'Total Registrations', value: 148, color: 'emerald' },
                        { label: 'Pending Approvals', value: 5, color: 'cyan' }
                    ].map((stat, i) => (
                        <div key={i} className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-8 rounded-[32px] shadow-sm">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{stat.label}</p>
                            <p className="text-4xl font-black text-[#1A1A1A] dark:text-white tracking-tighter">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Events Table Container */}
                <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-[40px] shadow-sm overflow-hidden">
                    <div className="p-8 border-b border-gray-50 dark:border-slate-800 flex justify-between items-center">
                        <h2 className="text-xl font-black text-[#1A1A1A] dark:text-white tracking-tight">Recent Events</h2>
                        <div className="flex gap-2">
                            <div className="w-8 h-8 rounded-full bg-gray-50 dark:bg-slate-800 flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors">
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                    <th className="px-8 py-6">Event Name</th>
                                    <th className="px-8 py-6">Type</th>
                                    <th className="px-8 py-6">Schedule</th>
                                    <th className="px-8 py-6">Mode</th>
                                    <th className="px-8 py-6 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50 dark:divide-slate-800">
                                {competitions.map((comp) => (
                                    <tr key={comp.comp_id} className="group hover:bg-gray-50/50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-8 py-6">
                                            <div className="flex flex-col">
                                                <span className="font-black text-[#1A1A1A] dark:text-white tracking-tight">{comp.comp_name}</span>
                                                <span className="text-xs text-gray-500 font-medium truncate max-w-[200px]">{comp.description || 'No description'}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${comp.comp_type === 'Hackathon' ? 'bg-orange-100 dark:bg-orange-500/10 text-orange-600' : comp.comp_type === 'Ideathon' ? 'bg-cyan-100 dark:bg-cyan-500/10 text-cyan-600' : 'bg-purple-100 dark:bg-purple-500/10 text-purple-600'}`}>
                                                {comp.comp_type}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-[#1A1A1A] dark:text-white">{comp.event_date}</span>
                                                <span className="text-xs text-gray-400 font-medium">{comp.start_time?.slice(0, 5)} - {comp.end_time?.slice(0, 5)}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-sm font-bold text-gray-500 group-hover:text-[#1A1A1A] dark:group-hover:text-white transition-colors">{comp.comp_method}</span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <button
                                                onClick={() => handleDeleteEvent(comp.comp_id)}
                                                className="p-2 text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Create Modal */}
                {showCreateModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-white/60 dark:bg-black/60 backdrop-blur-md" onClick={() => setShowCreateModal(false)} />

                        <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[40px] shadow-2xl border border-gray-100 dark:border-slate-800 p-10 md:p-16 overflow-hidden">
                            <h2 className="text-4xl font-black text-[#1A1A1A] dark:text-white tracking-tighter mb-10">New Event.</h2>

                            <form onSubmit={handleCreateEvent} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Event Name</label>
                                        <input
                                            required
                                            value={formData.comp_name}
                                            onChange={(e) => setFormData({ ...formData, comp_name: e.target.value })}
                                            className="w-full px-6 py-4 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500/50 transition-all font-medium"
                                            placeholder="Gen AI Hackathon"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Category</label>
                                        <select
                                            value={formData.comp_type}
                                            onChange={(e) => setFormData({ ...formData, comp_type: e.target.value })}
                                            className="w-full px-6 py-4 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl text-gray-900 dark:text-white focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500/50 transition-all font-medium appearance-none"
                                        >
                                            <option value="Hackathon">Hackathon</option>
                                            <option value="Ideathon">Ideathon</option>
                                            <option value="Technical">Technical</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Description</label>
                                    <textarea
                                        rows={3}
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full px-6 py-4 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500/50 transition-all font-medium"
                                        placeholder="Describe the event..."
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Date</label>
                                        <input
                                            type="date"
                                            required
                                            value={formData.event_date}
                                            onChange={(e) => setFormData({ ...formData, event_date: e.target.value })}
                                            className="w-full px-6 py-4 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl text-gray-900 dark:text-white font-medium focus:outline-none"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Starts At</label>
                                        <input
                                            type="time"
                                            required
                                            value={formData.start_time}
                                            onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
                                            className="w-full px-6 py-4 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl text-gray-900 dark:text-white font-medium focus:outline-none"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Ends At</label>
                                        <input
                                            type="time"
                                            required
                                            value={formData.end_time}
                                            onChange={(e) => setFormData({ ...formData, end_time: e.target.value })}
                                            className="w-full px-6 py-4 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl text-gray-900 dark:text-white font-medium focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setShowCreateModal(false)}
                                        className="flex-1 py-5 bg-gray-50 dark:bg-slate-800 text-[#555] dark:text-slate-400 text-lg font-black rounded-[22px] hover:bg-gray-100 dark:hover:bg-slate-700 transition-all active:scale-95"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 py-5 bg-[#FF8C42] text-white text-lg font-black rounded-[22px] shadow-xl shadow-orange-500/30 hover:bg-[#E66B35] transition-all hover:-translate-y-1 active:scale-95"
                                    >
                                        Launch Event
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
