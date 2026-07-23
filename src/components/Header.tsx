import React from 'react';
import { Database, FileText, Code, Cpu, Terminal, CheckCircle2, RotateCcw, Sparkles, Github, Download } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sqlEngine } from '../lib/sqlEngine';

interface HeaderProps {
  activeTab: number;
  setActiveTab: (tab: number) => void;
  onOpenDataBrowser: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onOpenDataBrowser }) => {
  const tabs = [
    { id: 1, title: 'Section 1: Conceptual', subtitle: 'Entities & ER Diagram', icon: Database },
    { id: 2, title: 'Section 2: Logical Design', subtitle: '3NF Normalization & Constraints', icon: FileText },
    { id: 3, title: 'Section 3: SQL Implementation', subtitle: 'Tables, Views, Functions, Procedures', icon: Code },
    { id: 4, title: 'Section 4: SQL Queries', subtitle: '13 Analytical Queries (15-27)', icon: Terminal },
    { id: 5, title: 'Section 5: Python Integration', subtitle: 'pyodbc & CRUD Operations', icon: Cpu },
    { id: 6, title: 'Section 6: Final Report', subtitle: 'Documentation & Exports', icon: CheckCircle2 },
    { id: 7, title: 'Section 7: Code & GitHub Export', subtitle: 'Download Raw SQL & Python Repository', icon: Github },
  ];

  const handleReset = () => {
    sqlEngine.resetDatabase();
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
    alert('Database has been reset to its initial state.');
  };

  const triggerCelebration = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <header className="bg-[#111111] border-b border-white/10 text-white sticky top-0 z-40 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-500 rounded-sm shadow-md">
              <Database className="w-6 h-6 text-black" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-white tracking-tight">
                  Bank Database Design System
                </h1>
                <span className="text-xs px-2 py-0.5 rounded-sm bg-white/10 text-emerald-400 border border-white/10 font-mono">
                  T-SQL & Python
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                Database Design Final Project • Complete Implementation of All 33 Steps
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap md:flex-nowrap self-start md:self-auto">
            <button
              onClick={() => setActiveTab(7)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-sm border transition shadow ${
                activeTab === 7
                  ? 'bg-emerald-500 text-black border-emerald-400'
                  : 'bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 border-emerald-500/30'
              }`}
              title="Download standalone project code & GitHub export"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub / Code Export (.zip)</span>
            </button>

            <button
              onClick={onOpenDataBrowser}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#080808] hover:bg-zinc-800 text-zinc-200 rounded-sm border border-white/10 transition"
              title="Browse Database Data"
            >
              <Database className="w-3.5 h-3.5 text-emerald-400" />
              <span>Browse Data</span>
            </button>

            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#080808] hover:bg-zinc-800 text-zinc-300 rounded-sm border border-white/10 transition"
              title="Reset Database"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
              <span>Reset</span>
            </button>

            <button
              onClick={triggerCelebration}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold bg-white hover:bg-zinc-200 text-black rounded-sm shadow transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Evaluate</span>
            </button>
          </div>
        </div>

        {/* Tabs Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5 pt-2 pb-3 border-t border-white/5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const isSpecial = tab.id === 7;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-2.5 py-2 rounded-sm text-xs transition-all duration-200 border text-left ${
                  isActive
                    ? isSpecial
                      ? 'bg-emerald-500 text-black border-emerald-400 shadow font-bold'
                      : 'bg-white text-black border-white shadow font-bold'
                    : isSpecial
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
                      : 'bg-[#080808] text-zinc-400 border-white/5 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? (isSpecial ? 'text-black' : 'text-black') : (isSpecial ? 'text-emerald-400' : 'text-zinc-500')}`} />
                <div className="min-w-0 flex-1 truncate">
                  <div className="font-semibold truncate">{tab.title}</div>
                  <div className={`text-[10px] truncate ${isActive ? (isSpecial ? 'text-black/80' : 'text-zinc-700') : (isSpecial ? 'text-emerald-400/80' : 'text-zinc-500')}`}>{tab.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
