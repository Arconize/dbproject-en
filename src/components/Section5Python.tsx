import React, { useState } from 'react';
import { Cpu, Copy, Check, Terminal, Database, PlusCircle, Edit3, Trash2, RefreshCw } from 'lucide-react';
import { pythonScriptTemplate } from '../data/bankDatabase';
import { PythonBankSimulator, PythonExecutionLog } from '../lib/pythonSimulator';

export const Section5Python: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<PythonExecutionLog[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const handleCopyPythonScript = () => {
    navigator.clipboard.writeText(pythonScriptTemplate);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunAction = (action: 'select' | 'insert' | 'update' | 'delete') => {
    setIsRunning(true);
    setTimeout(() => {
      const newLogs = PythonBankSimulator.runScriptStep(action);
      setLogs(prev => [...prev, ...newLogs]);
      setIsRunning(false);
    }, 400);
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Banner */}
      <div className="bg-[#111111] p-6 rounded-sm border border-white/10 shadow-xl text-white">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-medium uppercase tracking-[0.2em]">
              <Cpu className="w-4 h-4" />
              <span>Section 5: Python Integration via pyodbc Library</span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">Python Script Execution for SQL Connection, Querying & Full CRUD Operations</h2>
            <p className="text-xs text-zinc-400 max-w-3xl leading-relaxed font-light">
              Covers full Python database workflow: establishing ODBC ConnectionString, executing analytical SELECT queries (Steps 28-30), inserting records via INSERT (Step 31), updating records via UPDATE (Step 32), and deleting records via DELETE (Step 33).
            </p>
          </div>

          <button
            onClick={handleCopyPythonScript}
            className="flex items-center gap-2 px-5 py-2.5 bg-white text-black hover:bg-zinc-200 font-bold text-xs uppercase tracking-widest rounded-sm transition whitespace-nowrap shadow-md"
          >
            {copied ? <Check className="w-4 h-4 text-black" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy Full Python Source Code'}</span>
          </button>
        </div>
      </div>

      {/* Control Buttons Bar */}
      <div className="bg-[#111111] rounded-sm border border-white/10 p-5 shadow-xl text-white space-y-4">
        <div className="flex items-center justify-between border-b border-white/5 pb-3">
          <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-300 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span>Interactive Python Execution Workbench</span>
          </h3>
          <button
            onClick={handleClearLogs}
            className="text-xs text-zinc-400 hover:text-white flex items-center gap-1 font-mono"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Clear Logs</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={() => handleRunAction('select')}
            disabled={isRunning}
            className="flex items-center justify-center gap-2 p-3 bg-white text-black font-bold text-xs uppercase tracking-wider rounded-sm shadow hover:bg-zinc-200 transition"
          >
            <Database className="w-4 h-4" />
            <span>Connect & Run 5 Queries</span>
          </button>

          <button
            onClick={() => handleRunAction('insert')}
            disabled={isRunning}
            className="flex items-center justify-center gap-2 p-3 bg-white text-black font-bold text-xs uppercase tracking-wider rounded-sm shadow hover:bg-zinc-200 transition"
          >
            <PlusCircle className="w-4 h-4" />
            <span>31. Python INSERT Operation</span>
          </button>

          <button
            onClick={() => handleRunAction('update')}
            disabled={isRunning}
            className="flex items-center justify-center gap-2 p-3 bg-white text-black font-bold text-xs uppercase tracking-wider rounded-sm shadow hover:bg-zinc-200 transition"
          >
            <Edit3 className="w-4 h-4" />
            <span>32. Python UPDATE Operation</span>
          </button>

          <button
            onClick={() => handleRunAction('delete')}
            disabled={isRunning}
            className="flex items-center justify-center gap-2 p-3 bg-white text-black font-bold text-xs uppercase tracking-wider rounded-sm shadow hover:bg-zinc-200 transition"
          >
            <Trash2 className="w-4 h-4" />
            <span>33. Python DELETE Operation</span>
          </button>
        </div>
      </div>

      {/* Terminal Output Stream */}
      <div className="bg-[#080808] rounded-sm border border-white/10 p-5 shadow-2xl text-white space-y-4">
        <div className="flex items-center justify-between text-xs text-zinc-400 pb-2 border-b border-white/5">
          <div className="flex items-center gap-2 font-mono">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-600 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-600 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-600 inline-block"></span>
            <span className="ml-2 text-zinc-300">python bank_sql_server.py</span>
          </div>
          <span className="text-[11px] font-mono">pyodbc 5.0.1 • Python 3.11</span>
        </div>

        {logs.length > 0 ? (
          <div className="space-y-4 font-mono text-xs">
            {logs.map((log) => (
              <div key={log.id} className="p-4 rounded-sm bg-[#111111] border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-zinc-400 border-b border-white/5 pb-1.5">
                  <span className="text-emerald-400 font-bold">{log.step}</span>
                  <span>{log.timestamp}</span>
                </div>

                <div className="p-2.5 rounded-sm bg-[#080808] border border-white/5 text-emerald-300 text-[11px] text-left overflow-x-auto">
                  <code>{log.codeSnippet}</code>
                </div>

                <p className={`text-xs ${log.status === 'success' ? 'text-emerald-400 font-semibold' : log.status === 'error' ? 'text-rose-400 font-semibold' : 'text-zinc-300'}`}>
                  {log.output}
                </p>

                {log.data && log.data.length > 0 && (
                  <div className="overflow-x-auto rounded-sm border border-white/10 mt-2">
                    <table className="w-full text-left text-[11px]">
                      <thead className="bg-[#080808] text-zinc-400 font-medium">
                        <tr>
                          {Object.keys(log.data[0]).map((col, i) => (
                            <th key={i} className="p-2 border-b border-white/10 font-mono">{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-zinc-200">
                        {log.data.map((r, ri) => (
                          <tr key={ri}>
                            {Object.values(r).map((val: any, ci) => (
                              <td key={ci} className="p-2 font-mono">{String(val ?? '')}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="p-10 text-center text-xs text-zinc-500 font-light">
            Click any action button above to trigger Python pyodbc operations and view execution logs.
          </div>
        )}
      </div>

      {/* Code Viewer Panel */}
      <div className="bg-[#111111] rounded-sm border border-white/10 p-5 shadow-xl text-white space-y-3">
        <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-300 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-emerald-400" />
          <span>Full Python Source Code (pyodbc + pandas)</span>
        </h3>
        <div className="relative rounded-sm overflow-hidden border border-white/10 bg-[#080808] text-left">
          <pre className="p-4 text-xs font-mono text-emerald-300 overflow-x-auto max-h-[350px] leading-relaxed">
            <code>{pythonScriptTemplate}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
