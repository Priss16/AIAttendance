import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Sidebar } from '../components/Sidebar';
import { Card, CardTitle, CardContent } from '../components/Card';
import { Shield, Users, Database, Search, Filter, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid } from 'recharts';

export default function AdminDashboard() {
  const [courses, setCourses] = useState([]);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem('token');
        const { data } = await axios.get('http://localhost:5000/api/courses', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCourses(data);
      } catch (err) {
        console.error('Failed to fetch courses for admin', err);
      }
    };
    fetchCourses();
  }, []);

  const links = [
    { to: '/admin', label: 'Command Center', icon: <Shield size={20} />, end: true },
    { to: '/admin/profile', label: 'Admin Settings', icon: <Users size={20} /> }
  ];

  const globalData = [
    { day: 'Mon', attendance: 88, threshold: 75 },
    { day: 'Tue', attendance: 92, threshold: 75 },
    { day: 'Wed', attendance: 85, threshold: 75 },
    { day: 'Thu', attendance: 90, threshold: 75 },
    { day: 'Fri', attendance: 87, threshold: 75 }
  ];

  const deptData = [
    { name: 'Computer Sc.', avg: 88 },
    { name: 'Mech Eng.', avg: 82 },
    { name: 'Elec Eng.', avg: 79 },
    { name: 'Business', avg: 91 },
    { name: 'Arts', avg: 85 }
  ];

  return (
    <div className="flex w-full h-full min-h-[60vh] gap-6">
      <Sidebar links={links} />
      <div className="flex-1 space-y-6">
        
        <header className="glass p-6 rounded-3xl mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">Command Center</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Global SaaS Network Overview</p>
          </div>
          
          <div className="relative z-10 flex gap-3">
             <div className="relative group">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
               <input type="text" placeholder="Global Search..." className="pl-10 pr-4 py-2 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-48 focus:w-64 transition-all shadow-sm" />
             </div>
             <button className="bg-white/50 dark:bg-slate-800/50 p-2 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors shadow-sm">
               <Filter size={20} className="text-slate-600 dark:text-slate-300" />
             </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-blue-500/10 to-purple-600/10 border-blue-500/20 shadow-lg shadow-blue-500/5 hover:-translate-y-1 transition-transform">
            <CardTitle className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">Active Entities</CardTitle>
            <p className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-500">{courses.length}</p>
          </Card>
          <Card className="flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-green-500/10 to-emerald-600/10 border-green-500/20 shadow-lg shadow-green-500/5 hover:-translate-y-1 transition-transform">
            <CardTitle className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">Network Health</CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <TrendingUp size={28} className="text-green-500" />
              <p className="text-3xl font-extrabold text-green-500 max-w-full truncate">Optimal</p>
            </div>
          </Card>
          <Card className="flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-orange-500/10 to-red-600/10 border-orange-500/20 shadow-lg shadow-orange-500/5 hover:-translate-y-1 transition-transform">
            <CardTitle className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">Flagged Risks</CardTitle>
            <p className="text-5xl font-extrabold text-orange-500">12</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <Card className="neumorph dark:neumorph">
            <CardTitle className="mb-4 text-slate-800 dark:text-white px-2 pt-2">Global Attendance Traffic</CardTitle>
            <CardContent>
              <div className="h-64 w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={globalData}>
                      <defs>
                        <linearGradient id="colorAtt" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="day" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                      <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '16px', background: 'rgba(255,255,255,0.9)', border: '1px solid rgba(0,0,0,0.1)', color: '#0f172a', fontWeight: 'bold'}} />
                      <Area type="monotone" dataKey="attendance" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorAtt)" />
                      <Area type="monotone" dataKey="threshold" stroke="#ef4444" strokeDasharray="5 5" fill="none" />
                    </AreaChart>
                  </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="neumorph dark:neumorph">
            <CardTitle className="mb-4 text-slate-800 dark:text-white px-2 pt-2">Department Averages</CardTitle>
            <CardContent>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={deptData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} width={80} />
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '16px', background: 'rgba(255,255,255,0.9)', border: 'none'}} />
                    <Bar dataKey="avg" fill="currentColor" radius={[0, 6, 6, 0]} className="fill-blue-500 dark:fill-blue-400 hover:fill-blue-600 transition-colors" barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
