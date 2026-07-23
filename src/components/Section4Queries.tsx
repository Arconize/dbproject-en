import React, { useState, useEffect } from 'react';
import { Terminal, Play, AlertTriangle, Code2, Copy, Check, Filter } from 'lucide-react';
import { projectQueries } from '../data/bankDatabase';
import { sqlEngine } from '../lib/sqlEngine';
import { QueryDefinition } from '../types';

export const Section4Queries: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedQuery, setSelectedQuery] = useState<QueryDefinition>(projectQueries[0]);
  const [editableSQL, setEditableSQL] = useState<string>(projectQueries[0].sql);
  const [queryResult, setQueryResult] = useState<{ success: boolean; data?: any[]; error?: string; rowCount?: number } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setEditableSQL(selectedQuery.sql);
    handleExecuteQuery(selectedQuery.sql);
  }, [selectedQuery]);

  const handleExecuteQuery = (sqlToRun: string) => {
    const res = sqlEngine.runQuery(sqlToRun);
    setQueryResult(res);
  };

  const handleCopySQL = () => {
    navigator.clipboard.writeText(editableSQL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const categories = ['All', 'Basic', 'Join', 'Aggregate', 'Nested'];

  const filteredQueries = selectedCategory === 'All'
    ? projectQueries
    : projectQueries.filter(q => q.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-[#111111] p-6 rounded-sm border border-white/10 shadow-xl text-white">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-medium uppercase tracking-[0.2em]">
            <Terminal className="w-4 h-4" />
            <span>Section 4: SQL Server Queries (Queries 15 through 27)</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">Interactive Execution & Live Results for 13 Analytical SQL Queries</h2>
          <p className="text-xs text-zinc-400 max-w-3xl leading-relaxed font-light">
            Execution console for all 13 project required queries: Basic SQL (WHERE & HAVING), Multi-Table JOINs, Aggregate functions (SUM, AVG, COUNT, MAX), and Subqueries / Nested SELECT statements.
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <span className="text-xs text-zinc-400 font-semibold flex items-center gap-1">
          <Filter className="w-3.5 h-3.5 text-emerald-400" />
          <span>Category:</span>
        </span>
        {categories.map((cat, i) => (
          <button
            key={i}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-sm text-xs transition font-semibold ${
              selectedCategory === cat
                ? 'bg-white text-black font-bold shadow'
                : 'bg-[#080808] text-zinc-400 border border-white/5 hover:text-white hover:bg-white/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Query Master-Detail Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Queries List (4 cols) */}
        <div className="lg:col-span-4 bg-[#111111] rounded-sm border border-white/10 p-4 shadow-xl text-white space-y-2 max-h-[600px] overflow-y-auto">
          <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-300 pb-2 border-b border-white/5">
            Query Catalog ({filteredQueries.length} Total)
          </h3>

          <div className="space-y-2">
            {filteredQueries.map((q) => {
              const isSelected = selectedQuery.id === q.id;
              return (
                <button
                  key={q.id}
                  onClick={() => setSelectedQuery(q)}
                  className={`w-full text-left p-3 rounded-sm border transition flex flex-col gap-1 text-xs ${
                    isSelected
                      ? 'bg-white text-black border-white font-bold shadow'
                      : 'bg-[#080808] border-white/5 text-zinc-300 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={isSelected ? 'text-black font-bold' : 'text-zinc-200 font-semibold'}>{q.title}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-sm font-mono ${isSelected ? 'bg-black/10 text-black font-bold' : 'bg-white/5 text-zinc-400'}`}>
                      #{q.id}
                    </span>
                  </div>
                  <span className={`text-[10px] font-normal line-clamp-1 ${isSelected ? 'text-zinc-800' : 'text-zinc-400'}`}>{q.description}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Query Execution Playground (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Query Editor & Controls */}
          <div className="bg-[#111111] rounded-sm border border-white/10 p-5 shadow-xl text-white space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/5">
              <div>
                <h3 className="text-sm font-bold text-white">{selectedQuery.title}</h3>
                <p className="text-xs text-zinc-400 mt-0.5 font-light">{selectedQuery.description}</p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  onClick={handleCopySQL}
                  className="p-2 rounded-sm bg-[#080808] hover:bg-zinc-800 text-zinc-300 border border-white/10 transition"
                  title="Copy SQL Command"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => handleExecuteQuery(editableSQL)}
                  className="flex items-center gap-2 px-4 py-2 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-zinc-200 rounded-sm shadow transition"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Execute Query</span>
                </button>
              </div>
            </div>

            {/* Editable SQL Codearea */}
            <div className="relative rounded-sm overflow-hidden border border-white/10 bg-[#080808] text-left">
              <textarea
                value={editableSQL}
                onChange={(e) => setEditableSQL(e.target.value)}
                rows={5}
                className="w-full p-4 text-xs font-mono text-emerald-300 bg-transparent border-none focus:outline-none resize-none leading-relaxed"
                spellCheck={false}
              />
            </div>
          </div>

          {/* Results Grid Table */}
          <div className="bg-[#111111] rounded-sm border border-white/10 p-5 shadow-xl text-white space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-emerald-400" />
                <h4 className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-300">Query Results Output</h4>
              </div>
              {queryResult?.success && (
                <span className="text-xs px-2.5 py-1 rounded-sm bg-white/5 border border-white/10 text-emerald-400 font-mono">
                  Rows Returned: {queryResult.rowCount}
                </span>
              )}
            </div>

            {queryResult ? (
              queryResult.success ? (
                queryResult.data && queryResult.data.length > 0 ? (
                  <div className="overflow-x-auto rounded-sm border border-white/10 max-h-96">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#080808] text-zinc-400 font-medium sticky top-0 border-b border-white/10">
                        <tr>
                          {Object.keys(queryResult.data[0]).map((colKey, i) => (
                            <th key={i} className="p-3 border-b border-white/10 font-mono">
                              {colKey}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-zinc-200">
                        {queryResult.data.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-white/[0.02]">
                            {Object.values(row).map((val: any, cIdx) => (
                              <td key={cIdx} className="p-3 text-[11px] font-mono">
                                {val === null || val === undefined ? (
                                  <span className="text-zinc-600 italic">NULL</span>
                                ) : typeof val === 'number' ? (
                                  val.toLocaleString()
                                ) : (
                                  String(val)
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-6 text-center text-xs text-zinc-400 bg-[#080808] rounded-sm border border-white/10">
                    No matching records found for this query condition (Empty Result).
                  </div>
                )
              ) : (
                <div className="p-4 bg-[#080808] border border-rose-500/40 text-rose-300 rounded-sm text-xs flex items-center gap-2 font-mono">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>SQL Execution Error: {queryResult.error}</span>
                </div>
              )
            ) : (
              <div className="p-8 text-center text-xs text-zinc-500">
                Loading query results...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
