import React, { useState, useEffect } from 'react';
import { X, Database, Search, RefreshCw } from 'lucide-react';
import { sqlEngine } from '../lib/sqlEngine';

interface TableBrowserProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TableBrowser: React.FC<TableBrowserProps> = ({ isOpen, onClose }) => {
  const [selectedTable, setSelectedTable] = useState<string>('Customer');
  const [tableData, setTableData] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const tables = [
    { name: 'Customer', label: 'Customer' },
    { name: 'Account', label: 'Account' },
    { name: 'Branch', label: 'Branch' },
    { name: 'Employee', label: 'Employee' },
    { name: 'Loan', label: 'Loan' },
    { name: 'Transactions', label: 'Transactions' },
  ];

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen, selectedTable]);

  const loadData = () => {
    const rows = sqlEngine.getTableRows(selectedTable);
    setTableData(rows);
  };

  if (!isOpen) return null;

  const filteredRows = tableData.filter(row => {
    if (!searchTerm) return true;
    return Object.values(row).some(val =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#111111] border border-white/10 rounded-sm w-full max-w-5xl max-h-[85vh] flex flex-col shadow-2xl text-white overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-[#080808]">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-sm text-zinc-100 tracking-tight">Database Data Explorer</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-sm text-zinc-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters and Controls */}
        <div className="p-4 border-b border-white/5 bg-[#111111] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
            {tables.map(t => (
              <button
                key={t.name}
                onClick={() => setSelectedTable(t.name)}
                className={`px-3 py-1.5 rounded-sm text-xs transition font-semibold ${
                  selectedTable === t.name
                    ? 'bg-white text-black font-bold shadow'
                    : 'bg-[#080808] text-zinc-300 border border-white/5 hover:text-white hover:bg-white/5'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative w-full sm:w-60">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search in table..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#080808] border border-white/10 rounded-sm pl-9 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-white/30"
              />
            </div>

            <button
              onClick={loadData}
              className="p-2 bg-[#080808] hover:bg-zinc-800 rounded-sm text-zinc-300 border border-white/10 transition"
              title="Refresh Data"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Content Table */}
        <div className="p-4 overflow-auto flex-1">
          {filteredRows.length > 0 ? (
            <div className="overflow-x-auto rounded-sm border border-white/10">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#080808] text-zinc-400 font-medium sticky top-0 border-b border-white/10">
                  <tr>
                    {Object.keys(filteredRows[0]).map((colKey, i) => (
                      <th key={i} className="p-3 border-b border-white/10 font-mono">
                        {colKey}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-zinc-200">
                  {filteredRows.map((row, rIdx) => (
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
            <div className="p-10 text-center text-xs text-zinc-500 font-light">
              No records found in table {selectedTable}.
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-[#080808] border-t border-white/10 text-xs text-zinc-400 flex items-center justify-between font-mono">
          <span>Active Table: {selectedTable}</span>
          <span>Total Records: {filteredRows.length} rows</span>
        </div>
      </div>
    </div>
  );
};
