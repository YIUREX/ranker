import React from 'react';
import { Bot, Sparkles, Trophy, HeartHandshake } from 'lucide-react';
import { AnalysisStatus, RankingAnalysis } from '../types';
import { Button } from './Button';

interface AICommentaryProps {
  status: AnalysisStatus;
  analysis: RankingAnalysis | null;
  onAnalyze: () => void;
  playerCount: number;
}

export const AICommentary: React.FC<AICommentaryProps> = ({ 
  status, 
  analysis, 
  onAnalyze,
  playerCount
}) => {
  return (
    <div className="bg-white dark:bg-gradient-to-br dark:from-indigo-900/40 dark:to-slate-900/40 backdrop-blur-sm rounded-xl border border-indigo-200 dark:border-indigo-500/20 shadow-xl overflow-hidden relative transition-colors duration-300">
      <div className="absolute top-0 right-0 p-4 opacity-5 dark:opacity-10 pointer-events-none text-indigo-600 dark:text-indigo-400">
        <Bot className="w-32 h-32" />
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-500/20 rounded-lg border border-indigo-200 dark:border-indigo-500/30">
              <Sparkles className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Gemini Sports Desk</h2>
              <p className="text-sm text-slate-500 dark:text-indigo-300">Análisis inteligente de la competición</p>
            </div>
          </div>
          
          <Button 
            onClick={onAnalyze} 
            isLoading={status === AnalysisStatus.LOADING}
            variant="primary"
            icon={<Bot className="w-4 h-4" />}
            disabled={playerCount < 2}
          >
            {analysis ? 'Actualizar Análisis' : 'Analizar Ranking'}
          </Button>
        </div>

        {status === AnalysisStatus.ERROR && (
           <div className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-300 p-4 rounded-lg text-sm mb-4">
             Hubo un problema al conectar con Gemini. Por favor, intenta de nuevo.
           </div>
        )}

        {analysis && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-3 text-slate-700 dark:text-slate-300">
                <Bot className="w-4 h-4" />
                <h3 className="font-semibold text-sm uppercase tracking-wider">Resumen</h3>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                "{analysis.summary}"
              </p>
            </div>

            <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg border border-indigo-200 dark:border-indigo-500/20">
              <div className="flex items-center gap-2 mb-3 text-yellow-600 dark:text-yellow-400">
                <Trophy className="w-4 h-4" />
                <h3 className="font-semibold text-sm uppercase tracking-wider">MVP Spotlight</h3>
              </div>
              <p className="text-indigo-800 dark:text-indigo-200 text-sm leading-relaxed italic">
                "{analysis.mvpComment}"
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-3 text-emerald-600 dark:text-emerald-400">
                <HeartHandshake className="w-4 h-4" />
                <h3 className="font-semibold text-sm uppercase tracking-wider">Ánimo</h3>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                "{analysis.encouragement}"
              </p>
            </div>

          </div>
        )}
        
        {!analysis && status !== AnalysisStatus.LOADING && (
          <div className="text-center py-8 text-slate-500">
            <p>Pulsa "Analizar Ranking" para que la IA comente la situación actual.</p>
          </div>
        )}
      </div>
    </div>
  );
};