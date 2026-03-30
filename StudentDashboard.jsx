import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Sidebar } from '../components/Sidebar';
import { Card, CardTitle, CardContent, CardHeader } from '../components/Card';
import { LayoutDashboard, Calendar, Sparkles, TrendingUp, Flame } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Leaderboard } from '../components/Leaderboard';
import { Heatmap } from '../components/Heatmap';

export default function StudentDashboard() {
  const [stats, setStats] = useState(null);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const { data } = await axios.get('http://localhost:5000/api/attendance/stats', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  const links = [
    { to: '/student', label: 'Dashboard', icon: <LayoutDashboard size={20} />, end: true },
    { to: '/student/history', label: 'History', icon: <Calendar size={20} /> }
  ];

  let chartData = [];
  let currentStreak = 0;

  if (stats && stats.records) {
    // Calculate Streak
    const reversed = [...stats.records].reverse();
    for (let r of reversed) {
      if (r.status === 'present') currentStreak++;
      else break;
    }

    // Chart Data
    const courseBreakdown = stats.records.reduce((acc, curr) => {
      const name = curr.course?.name || 'Subject';
      if (!acc[name]) acc[name] = { total: 0, present: 0 };
      acc[name].total++;
      if (curr.status === 'present') acc[name].present++;
      return acc;
    }, {});

    chartData = Object.keys(courseBreakdown).map(key => ({
      name: key.length > 15 ? key.substring(0, 15) + '...' : key,
      Attendance: Math.round((courseBreakdown[key].present / courseBreakdown[key].total) * 100)
    }));
  }

  return (
    <div className="flex w-full h-full min-h-[60vh] gap-6">
      <Sidebar links={links} />
      <div className="flex-1 space-y-6">
        
        <header className="glass p-6 rounded-3xl mb-6 relative overflow-hidden">
          <div className="relative z-10 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                Welcome, {user?.name} {stats?.percentage >= 90 && <Sparkles className="text-yellow-500" />}
              </h1>
              <p className="text-slate-500 dark:text-slate-400 mt-1">Here is your attendance overview</p>
            </div>
            {stats && stats.percentage >= 95 && (
              <div className="glass px-4 py-2 rounded-xl border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400 font-medium flex items-center gap-2">
                <TrendingUp size={18} /> Stellar Performance! Keep it up.
              </div>
            )}
            {stats && stats.percentage < 70 && (
              <div className="glass px-4 py-2 rounded-xl border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400 font-medium">
                ⚠️ Warning: Your attendance is critically low.
              </div>
            )}
          </div>
        </header>

        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="col-span-1 lg:col-span-2">
              <CardTitle className="text-sm font-medium text-slate-500">Overall Attendance</CardTitle>
              <p className="text-5xl font-extrabold text-blue-600 mt-3">{stats.percentage}%</p>
            </Card>
            <Card>
              <CardTitle className="text-sm font-medium text-slate-500">Present</CardTitle>
              <p className="text-4xl font-bold text-green-500 mt-3">{stats.present}</p>
            </Card>
            <Card>
              <CardTitle className="text-sm font-medium text-slate-500">Absent</CardTitle>
              <p className="text-4xl font-bold text-red-500 mt-3">{stats.absent}</p>
            </Card>
            <Card className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/20">
              <CardTitle className="text-sm font-medium text-orange-600 dark:text-orange-400 flex items-center gap-2">
                <Flame size={16} /> Daily Streak
              </CardTitle>
              <p className="text-4xl font-bold text-orange-500 mt-3">{currentStreak}</p>
            </Card>
          </div>
        )}

        {chartData.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
            <div className="lg:col-span-2 space-y-6">
              <Heatmap records={stats.records} />
              <Card className="neumorph dark:neumorph">
                <CardHeader>
                  <CardTitle>Subject-wise Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-72 w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                        <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '16px', background: 'rgba(255,255,255,0.9)', border: '1px solid #e2e8f0', color: '#1e293b', fontWeight: 'bold'}} />
                        <Bar dataKey="Attendance" fill="currentColor" radius={[6, 6, 0, 0]} className="fill-blue-500 dark:fill-blue-400 hover:fill-blue-600 transition-all" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-1 border-l border-white/20 pl-6 hidden lg:block">
              <Leaderboard />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
