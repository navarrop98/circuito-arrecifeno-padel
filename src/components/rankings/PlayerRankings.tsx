"use client";

import { Trophy, TrendingUp, User } from 'lucide-react';

export default function PlayerRankings() {
  const rankings = [
    { position: 1, name: 'Carlos Martínez', points: 2450, change: 'up', category: 'Open' },
    { position: 2, name: 'Ana López', points: 2310, change: 'up', category: 'Open' },
    { position: 3, name: 'Juan Pérez', points: 2180, change: 'down', category: '1ra' },
    { position: 4, name: 'María García', points: 2050, change: 'up', category: '1ra' },
    { position: 5, name: 'Pedro Sánchez', points: 1920, change: 'steady', category: '2da' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6">
        <div className="flex items-center gap-3 text-white">
          <Trophy className="h-8 w-8" />
          <h3 className="text-2xl font-bold">Top 5 Jugadores</h3>
        </div>
      </div>
      
      <div className="divide-y">
        {rankings.map((player) => (
          <div key={player.position} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100">
                  <span className={`text-lg font-bold ${
                    player.position <= 3 ? 'text-yellow-600' : 'text-gray-700'
                  }`}>
                    {player.position}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">{player.name}</h4>
                  <p className="text-sm text-gray-500">{player.category} Categoría</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="font-bold text-gray-800">{player.points.toLocaleString()} pts</div>
                  <div className="flex items-center gap-1 text-sm">
                    {player.change === 'up' && <TrendingUp className="h-4 w-4 text-green-500" />}
                    {player.change === 'down' && <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />}
                    <span className={`
                      ${player.change === 'up' ? 'text-green-600' : ''}
                      ${player.change === 'down' ? 'text-red-600' : ''}
                      ${player.change === 'steady' ? 'text-gray-500' : ''}
                    `}>
                      {player.change === 'up' ? '+2' : player.change === 'down' ? '-1' : '='}
                    </span>
                  </div>
                </div>
                <User className="h-8 w-8 text-gray-400" />
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-4 bg-gray-50 text-center">
        <a href="/rankings" className="text-blue-600 hover:text-blue-800 font-medium">
          Ver ranking completo →
        </a>
      </div>
    </div>
  );
}
