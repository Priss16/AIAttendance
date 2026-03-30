import React from 'react';
import { Trophy, Star } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from './Card';

export function Leaderboard() {
  const leaders = [
    { name: "Jane Smith", attendance: 100, streak: 12, rank: 1 },
    { name: "Mike Ross", attendance: 98, streak: 8, rank: 2 },
    { name: "Rachel Zane", attendance: 95, streak: 5, rank: 3 },
  ];

  return (
    <Card className="h-full bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/20 neumorph dark:neumorph">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-yellow-600 dark:text-yellow-500">
          <Trophy size={20} /> Hall of Fame
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {leaders.map((L) => (
          <div key={L.name} className="flex items-center justify-between glass p-3 rounded-2xl hover:scale-[1.02] transition-transform">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-sm ${L.rank === 1 ? 'bg-yellow-400 text-white shadow-lg' : L.rank === 2 ? 'bg-slate-300 text-slate-700 shadow-md' : 'bg-orange-300 text-orange-900 shadow-md'}`}>
                {L.rank}
              </div>
              <div className="font-semibold text-slate-800 dark:text-slate-200">{L.name}</div>
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-400 bg-white/50 dark:bg-slate-900/50 px-3 py-1 rounded-full">
              {L.attendance}% <Star size={14} className="text-yellow-500 fill-yellow-500" />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
