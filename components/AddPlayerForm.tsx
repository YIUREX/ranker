import React, { useState } from 'react';
import { UserPlus, Plus } from 'lucide-react';
import { Button } from './Button';

interface AddPlayerFormProps {
  onAddPlayer: (name: string, score: number) => void;
}

export const AddPlayerForm: React.FC<AddPlayerFormProps> = ({ onAddPlayer }) => {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && score) {
      onAddPlayer(name.trim(), Number(score));
      setName('');
      setScore('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl transition-colors duration-300">
      <div className="flex items-center gap-2 mb-4 text-indigo-600 dark:text-indigo-400">
        <UserPlus className="w-5 h-5" />
        <h2 className="text-lg font-semibold">Añadir Participante</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-7">
          <label htmlFor="name" className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
            Nombre
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. Juan Pérez"
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            required
          />
        </div>
        
        <div className="md:col-span-3">
          <label htmlFor="score" className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
            Puntaje
          </label>
          <input
            id="score"
            type="number"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            placeholder="0"
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            required
          />
        </div>

        <div className="md:col-span-2 flex items-end">
          <Button 
            type="submit" 
            className="w-full"
            icon={<Plus className="w-4 h-4" />}
          >
            Añadir
          </Button>
        </div>
      </div>
    </form>
  );
};