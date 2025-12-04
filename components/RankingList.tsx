import React from 'react';
import { Player } from '../types';
import { Trophy, Medal, Trash2 } from 'lucide-react';

interface RankingListProps {
  players: Player[];
  onDeletePlayer: (id: string) => void;
}

export const RankingList: React.FC<RankingListProps> = ({ players, onDeletePlayer }) => {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  if (players.length === 0) {
    return (
      <div className="text-center py-12 bg-white dark:bg-slate-800/30 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 transition-colors duration-300">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 mb-4">
          <Trophy className="w-8 h-8 opacity-50" />
        </div>
        <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300">Ranking Vacío</h3>
        <p className="text-slate-500 mt-1">Añade participantes para comenzar.</p>
      </div>
    );
  }

  return (
    <div 
      id="ranking-list-container"
      className="bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden transition-colors duration-300"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-16 text-center">Pos</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Nombre</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right">Puntaje</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-16 text-center">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {sortedPlayers.map((player, index) => {
              const isFirst = index === 0;
              const isSecond = index === 1;
              const isThird = index === 2;

              return (
                <tr key={player.id} className="group hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors duration-150">
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <div className="flex items-center justify-center">
                      {isFirst && <Trophy className="w-6 h-6 text-yellow-500 dark:text-yellow-400 drop-shadow-sm" />}
                      {isSecond && <Medal className="w-6 h-6 text-slate-400 dark:text-slate-300" />}
                      {isThird && <Medal className="w-6 h-6 text-amber-600 dark:text-amber-600" />}
                      {!isFirst && !isSecond && !isThird && (
                        <span className="text-slate-500 font-mono font-medium">#{index + 1}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`font-medium ${isFirst ? 'text-yellow-600 dark:text-yellow-400 text-lg' : 'text-slate-900 dark:text-slate-200'}`}>
                      {player.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-600">
                      {player.score.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <button
                      onClick={() => onDeletePlayer(player.id)}
                      className="text-slate-400 hover:text-red-500 dark:text-slate-500 dark:hover:text-red-400 transition-colors p-2 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg"
                      title="Eliminar"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};