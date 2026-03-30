import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Card, CardTitle, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { User, Settings, Bell, Camera, Shield, BookOpen, LayoutDashboard } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProfileSettings() {
  const user = JSON.parse(localStorage.getItem('user')) || {};
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Profile preferences updated successfully!');
    }, 1500);
  };

  const links = user.role === 'student' ? [
    { to: '/student', label: 'Dashboard', icon: <LayoutDashboard size={20} />, end: true },
    { to: '/student/profile', label: 'Settings', icon: <Settings size={20} /> }
  ] : user.role === 'faculty' ? [
    { to: '/faculty', label: 'My Classes', icon: <BookOpen size={20} />, end: true },
    { to: '/faculty/profile', label: 'Settings', icon: <Settings size={20} /> }
  ] : [
    { to: '/admin', label: 'Overview', icon: <Shield size={20} />, end: true },
    { to: '/admin/profile', label: 'Settings', icon: <Settings size={20} /> }
  ];

  return (
    <div className="flex w-full h-full min-h-[60vh] gap-6">
      <Sidebar links={links} />
      <div className="flex-1 space-y-6 max-w-4xl mx-auto w-full">
        <header className="glass p-6 rounded-3xl mb-6">
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Account Settings</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your centralized SaaS profile and preferences</p>
        </header>

        <Card className="neumorph dark:neumorph">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex flex-col items-center gap-4">
                <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 p-1 relative group cursor-pointer shadow-xl">
                  <div className="w-full h-full bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center overflow-hidden">
                    <span className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-purple-400">{user.name?.charAt(0)}</span>
                  </div>
                  <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                    <Camera size={28} />
                  </div>
                </div>
                <button className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors">Change Avatar</button>
              </div>

              <div className="flex-1 space-y-6 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                    <input type="text" defaultValue={user.name} className="w-full bg-white dark:bg-slate-800 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all shadow-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Email Address</label>
                    <input type="email" defaultValue={user.email} disabled className="w-full bg-slate-100 dark:bg-slate-800/50 rounded-xl px-4 py-3 text-slate-500 cursor-not-allowed border border-transparent shadow-inner" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Department / Organization</label>
                  <input type="text" defaultValue={user.department || 'General Campus'} className="w-full bg-white dark:bg-slate-800 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all shadow-sm" />
                </div>

                <div className="pt-8 border-t border-slate-200 dark:border-slate-700/50 space-y-4">
                  <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-lg"><Bell size={20} className="text-purple-500" /> Notification Preferences</h3>
                  <div className="flex items-center justify-between glass p-5 rounded-2xl hover:scale-[1.01] transition-transform">
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200">Critical Alerts</p>
                      <p className="text-sm text-slate-500 mt-1">Receive warnings when attendance drops below the 75% threshold.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600 shadow-inner"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between glass p-5 rounded-2xl hover:scale-[1.01] transition-transform">
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200">Weekly Digest</p>
                      <p className="text-sm text-slate-500 mt-1">Receive a weekly summary of your stats and streaks via email.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600 shadow-inner"></div>
                    </label>
                  </div>
                </div>

                <div className="flex justify-end pt-6">
                  <Button onClick={handleSave} disabled={loading} className="px-10 py-3 text-md rounded-xl shadow-lg shadow-blue-500/30 font-bold">
                    {loading ? 'Saving securely...' : 'Save Preferences'}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
