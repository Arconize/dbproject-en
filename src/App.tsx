import React, { useState } from 'react';
import { Header } from './components/Header';
import { Section1Conceptual } from './components/Section1Conceptual';
import { Section2Logical } from './components/Section2Logical';
import { Section3Implementation } from './components/Section3Implementation';
import { Section4Queries } from './components/Section4Queries';
import { Section5Python } from './components/Section5Python';
import { Section6Report } from './components/Section6Report';
import { Section7CodeExport } from './components/Section7CodeExport';
import { TableBrowser } from './components/TableBrowser';

export default function App() {
  const [activeTab, setActiveTab] = useState<number>(1);
  const [isDataBrowserOpen, setIsDataBrowserOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-black text-white font-sans text-left selection:bg-emerald-500 selection:text-white" dir="ltr">
      {/* App Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenDataBrowser={() => setIsDataBrowserOpen(true)}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {activeTab === 1 && <Section1Conceptual />}
        {activeTab === 2 && <Section2Logical />}
        {activeTab === 3 && <Section3Implementation />}
        {activeTab === 4 && <Section4Queries />}
        {activeTab === 5 && <Section5Python />}
        {activeTab === 6 && <Section6Report />}
        {activeTab === 7 && <Section7CodeExport />}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#080808] py-6 text-center text-xs text-zinc-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Final Project for Database Design Course • Full Banking System Implementation in SQL Server & Python</span>
          <span className="font-mono text-zinc-500">T-SQL 2022 • pyodbc • React 19 • Tailwind CSS</span>
        </div>
      </footer>

      {/* Live Table Explorer Modal */}
      <TableBrowser
        isOpen={isDataBrowserOpen}
        onClose={() => setIsDataBrowserOpen(false)}
      />
    </div>
  );
}
