'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { Competition } from '@/lib/types/database';

export default function AdminDashboard() {
    const [user, setUser] = useState<any>(null);
    const [competitions, setCompetitions] = useState<Competition[]>([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [formData, setFormData] = useState({
        comp_name: '',
        comp_type: '',
        comp_hours: '',
        comp_method: '',
    });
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

    const handleCreateEvent = async (e: React.FormEvent) => {
        e.preventDefault();

        const { error } = await supabase
            .from('comp_db')
            .insert([{
                comp_name: formData.comp_name,
                comp_type: formData.comp_type,
                comp_hours: parseInt(formData.comp_hours) || null,
                comp_method: formData.comp_method,
            }]);

        if (error) {
            alert('Error creating event: ' + error.message);
            return;
        }

        alert('Event created successfully!');
        setShowCreateModal(false);
        setFormData({ comp_name: '', comp_type: '', comp_hours: '', comp_method: '' });
        fetchCompetitions();
    };

    const handleDeleteEvent = async (compId: string) => {
        if (!confirm('Are you sure you want to delete this event?')) return;

        const { error } = await supabase
            .from('comp_db')
            .delete()
            .eq('comp_id', compId);

        if (error) {
            alert('Error deleting event: ' + error.message);
            return;
        }

        alert('Event deleted successfully!');
        fetchCompetitions();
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
                        <span className="text-white font-bold text-xl">Admin Portal</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/calendar"
                            className="px-4 py-2 text-white/80 hover:text-white transition-colors"
                        >
                            Calendar
                        </Link>
                        <div className="flex items-center gap-3 px-4 py-2 bg-white/10 rounded-full">
                            <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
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
                {/* Header */}
                <div className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-4xl font-bold text-white mb-2">
                            Admin Dashboard 🎯
                        </h1>
                        <p className="text-white/70 text-lg">
                            Manage events and monitor student registrations
                        </p>
                    </div>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Create Event
                    </button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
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
                                <p className="text-white/70 text-sm mb-1">Active Events</p>
                                <p className="text-3xl font-bold text-white">{competitions.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/70 text-sm mb-1">Registrations</p>
                                <p className="text-3xl font-bold text-white">0</p>
                            </div>
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/70 text-sm mb-1">Departments</p>
                                <p className="text-3xl font-bold text-white">5</p>
                            </div>
                            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Events Table */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden">
                    <div className="px-6 py-4 border-b border-white/10">
                        <h2 className="text-xl font-bold text-white">All Events</h2>
                    </div>

                    {competitions.length === 0 ? (
                        <div className="p-12 text-center">
                            <p className="text-white/60 text-lg">No events created yet. Click "Create Event" to get started!</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-white/5">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Event Name</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Type</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Duration</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Method</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold text-white/80">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/10">
                                    {competitions.map((comp) => (
                                        <tr key={comp.comp_id} className="hover:bg-white/5 transition-colors">
                                            <td className="px-6 py-4 text-white font-medium">{comp.comp_name}</td>
                                            <td className="px-6 py-4">
                                                <span className="px-3 py-1 bg-purple-500/30 text-purple-200 rounded-full text-sm">
                                                    {comp.comp_type || 'N/A'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-white/70">{comp.comp_hours ? `${comp.comp_hours}h` : 'N/A'}</td>
                                            <td className="px-6 py-4 text-white/70">{comp.comp_method || 'N/A'}</td>
                                            <td className="px-6 py-4">
                                                <button
                                                    onClick={() => handleDeleteEvent(comp.comp_id)}
                                                    className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-200 rounded-lg transition-colors text-sm"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>

            {/* Create Event Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-gradient-to-br from-indigo-900/90 to-purple-900/90 backdrop-blur-md rounded-3xl border border-white/20 p-8 max-w-md w-full shadow-2xl">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-white">Create New Event</h2>
                            <button
                                onClick={() => setShowCreateModal(false)}
                                className="text-white/60 hover:text-white transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={handleCreateEvent} className="space-y-4">
                            <div>
                                <label className="block text-white/80 text-sm font-medium mb-2">Event Name *</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.comp_name}
                                    onChange={(e) => setFormData({ ...formData, comp_name: e.target.value })}
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    placeholder="e.g., Hackathon 2026"
                                />
                            </div>

                            <div>
                                <label className="block text-white/80 text-sm font-medium mb-2">Event Type</label>
                                <input
                                    type="text"
                                    value={formData.comp_type}
                                    onChange={(e) => setFormData({ ...formData, comp_type: e.target.value })}
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    placeholder="e.g., Technical, Cultural"
                                />
                            </div>

                            <div>
                                <label className="block text-white/80 text-sm font-medium mb-2">Duration (hours)</label>
                                <input
                                    type="number"
                                    value={formData.comp_hours}
                                    onChange={(e) => setFormData({ ...formData, comp_hours: e.target.value })}
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    placeholder="e.g., 24"
                                />
                            </div>

                            <div>
                                <label className="block text-white/80 text-sm font-medium mb-2">Method</label>
                                <input
                                    type="text"
                                    value={formData.comp_method}
                                    onChange={(e) => setFormData({ ...formData, comp_method: e.target.value })}
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    placeholder="e.g., Online, Offline"
                                />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowCreateModal(false)}
                                    className="flex-1 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                                >
                                    Create Event
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
