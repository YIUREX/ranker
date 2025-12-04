import React, { useState, useEffect } from 'react';
import { Player } from './types';
import { AddPlayerForm } from './components/AddPlayerForm';
import { RankingList } from './components/RankingList';
import { ScoreChart } from './components/ScoreChart';
import { LayoutDashboard, Moon, Sun } from 'lucide-react';

type Theme = 'light' | 'dark';

const App: React.FC = () => {
  // --- State: Data ---
  const [players, setPlayers] = useState<Player[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('rankmaster_players');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
  
  // --- State: UI ---
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') as Theme;
      if (savedTheme) return savedTheme;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
  });

  // --- Effects ---
  useEffect(() => {
    localStorage.setItem('rankmaster_players', JSON.stringify(players));
  }, [players]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // --- Handlers ---
  const handleAddPlayer = (name: string, score: number) => {
    const newPlayer: Player = {
      id: crypto.randomUUID(),
      name,
      score,
      addedAt: Date.now()
    };
    setPlayers(prev => [...prev, newPlayer]);
  };

  const handleDeletePlayer = (id: string) => {
    setPlayers(prev => prev.filter(p => p.id !== id));
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="min-h-screen pb-20 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-500/30">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Ranker</h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
             <div className="text-sm text-slate-500 dark:text-slate-400 hidden sm:block">
                {players.length} {players.length === 1 ? 'Participante' : 'Participantes'}
             </div>
             
             <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 hidden sm:block"></div>
             
             <button 
               onClick={toggleTheme}
               className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
               aria-label="Alternar tema"
             >
               {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
             </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        
        {/* Top Section: Form & Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <div>
              <AddPlayerForm onAddPlayer={handleAddPlayer} />
           </div>
           <div>
              <ScoreChart players={players} isDark={theme === 'dark'} />
           </div>
        </div>

        {/* Bottom Section: The List */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Tabla de Clasificación</h2>
          </div>
          
          <RankingList 
            players={players} 
            onDeletePlayer={handleDeletePlayer} 
          />
        </div>

      </main>
    </div>
  );
};

export default App;