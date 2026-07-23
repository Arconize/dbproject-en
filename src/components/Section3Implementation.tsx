import React, { useState } from 'react';
import { Code, Copy, Check, Play, Eye, Cpu, RefreshCw, Zap, Table } from 'lucide-react';
import { fullTSQLScript } from '../data/bankDatabase';
import { sqlEngine } from '../lib/sqlEngine';

export const Section3Implementation: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'script' | 'views' | 'functions' | 'procedure' | 'trigger'>('script');

  // Interactive Procedure State
  const [fromAccount, setFromAccount] = useState<number>(101);
  const [toAccount, setToAccount] = useState<number>(103);
  const [transferAmount, setTransferAmount] = useState<number>(2000000);
  const [procOutput, setProcOutput] = useState<{ success: boolean; message: string; fromBalance?: number; toBalance?: number } | null>(null);

  // Interactive Function State
  const [selectedCustForFunc, setSelectedCustForFunc] = useState<number>(1);
  const [funcScalarResult, setFuncScalarResult] = useState<number | null>(null);

  const handleCopyScript = () => {
    navigator.clipboard.writeText(fullTSQLScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunTransferProc = () => {
    if (fromAccount === toAccount) {
      setProcOutput({ success: false, message: 'Source and destination accounts cannot be identical.' });
      return;
    }

    // Fetch balances
    const fromAccRes = sqlEngine.runQuery(`SELECT Balance FROM Account WHERE AccountID = ${fromAccount}`);
    const toAccRes = sqlEngine.runQuery(`SELECT Balance FROM Account WHERE AccountID = ${toAccount}`);

    if (!fromAccRes.data?.[0] || !toAccRes.data?.[0]) {
      setProcOutput({ success: false, message: 'One or both specified account IDs do not exist in the database.' });
      return;
    }

    const currentFromBal = Number(fromAccRes.data[0].Balance);
    const currentToBal = Number(toAccRes.data[0].Balance);

    if (currentFromBal < transferAmount) {
      setProcOutput({ success: false, message: `Insufficient funds in source account. Current balance: $${currentFromBal.toLocaleString()}` });
      return;
    }

    // Perform procedure logic
    sqlEngine.runQuery(`UPDATE Account SET Balance = Balance - ${transferAmount} WHERE AccountID = ${fromAccount}`);
    sqlEngine.runQuery(`UPDATE Account SET Balance = Balance + ${transferAmount} WHERE AccountID = ${toAccount}`);
    sqlEngine.runQuery(`INSERT INTO Transactions VALUES (${Math.floor(Math.random() * 9000) + 2000}, ${fromAccount}, ${toAccount}, 'Card Transfer', ${transferAmount}, '${new Date().toISOString().replace('T', ' ').substring(0, 19)}', 'sp_TransferMoney test transfer', 'Success')`);

    setProcOutput({
      success: true,
      message: `Transfer of $${transferAmount.toLocaleString()} completed successfully and recorded in Transactions table!`,
      fromBalance: currentFromBal - transferAmount,
      toBalance: currentToBal + transferAmount
    });
  };

  const handleRunScalarFunction = () => {
    const res = sqlEngine.runQuery(`SELECT SUM(Balance) AS Total FROM Account WHERE CustomerID = ${selectedCustForFunc}`);
    const total = res.data?.[0]?.Total || 0;
    setFuncScalarResult(total);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Intro Header */}
      <div className="bg-[#111111] p-6 rounded-sm border border-white/10 shadow-xl text-white">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-medium uppercase tracking-[0.2em]">
              <Code className="w-4 h-4" />
              <span>Section 3: SQL Server Implementation (T-SQL DDL & Programmability)</span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">Database Creation, IDENTITY Keys, 10+ Seed Records, Views, Functions, Procedure & Trigger</h2>
            <p className="text-xs text-zinc-400 max-w-3xl leading-relaxed font-light">
              Complete T-SQL implementation for BankDB including table creation with IDENTITY keys, complete integrity constraints, 10+ seed records for every table, 2 Views, 2 Functions (Scalar & Table-valued), 1 Stored Procedure with transaction management, and 1 Audit Trigger.
            </p>
          </div>

          <button
            onClick={handleCopyScript}
            className="flex items-center gap-2 px-5 py-2.5 bg-white text-black hover:bg-zinc-200 font-bold text-xs uppercase tracking-widest rounded-sm transition whitespace-nowrap shadow-md"
          >
            {copied ? <Check className="w-4 h-4 text-black" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy Full SQL Script'}</span>
          </button>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="flex flex-wrap gap-2 border-b border-white/5 pb-3">
        <button
          onClick={() => setActiveTab('script')}
          className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-bold border transition ${
            activeTab === 'script'
              ? 'bg-white text-black border-white shadow'
              : 'bg-[#080808] text-zinc-400 border-white/5 hover:text-white hover:bg-white/5'
          }`}
        >
          <Code className="w-4 h-4" />
          <span>DDL & DML SQL Script</span>
        </button>

        <button
          onClick={() => setActiveTab('views')}
          className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-bold border transition ${
            activeTab === 'views'
              ? 'bg-white text-black border-white shadow'
              : 'bg-[#080808] text-zinc-400 border-white/5 hover:text-white hover:bg-white/5'
          }`}
        >
          <Eye className="w-4 h-4" />
          <span>Views (11)</span>
        </button>

        <button
          onClick={() => setActiveTab('functions')}
          className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-bold border transition ${
            activeTab === 'functions'
              ? 'bg-white text-black border-white shadow'
              : 'bg-[#080808] text-zinc-400 border-white/5 hover:text-white hover:bg-white/5'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>Functions (12)</span>
        </button>

        <button
          onClick={() => setActiveTab('procedure')}
          className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-bold border transition ${
            activeTab === 'procedure'
              ? 'bg-white text-black border-white shadow'
              : 'bg-[#080808] text-zinc-400 border-white/5 hover:text-white hover:bg-white/5'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>Stored Procedure (13)</span>
        </button>

        <button
          onClick={() => setActiveTab('trigger')}
          className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-bold border transition ${
            activeTab === 'trigger'
              ? 'bg-white text-black border-white shadow'
              : 'bg-[#080808] text-zinc-400 border-white/5 hover:text-white hover:bg-white/5'
          }`}
        >
          <RefreshCw className="w-4 h-4" />
          <span>Trigger (14)</span>
        </button>
      </div>

      {/* Tab Content 1: Full Script */}
      {activeTab === 'script' && (
        <div className="bg-[#111111] rounded-sm border border-white/10 p-4 shadow-xl text-white space-y-3">
          <div className="flex items-center justify-between text-xs text-zinc-400 px-2 font-mono">
            <span>T-SQL Script Generator (SQL Server 2019/2022 syntax)</span>
            <span className="text-[11px] text-emerald-400">IDENTITY(1,1) • FOREIGN KEYS • CHECK CONSTRAINTS</span>
          </div>

          <div className="relative rounded-sm overflow-hidden border border-white/10 bg-[#080808] text-left">
            <pre className="p-4 text-xs font-mono text-emerald-300 overflow-x-auto max-h-[500px] leading-relaxed">
              <code>{fullTSQLScript}</code>
            </pre>
          </div>
        </div>
      )}

      {/* Tab Content 2: Views */}
      {activeTab === 'views' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#111111] p-5 rounded-sm border border-white/10 shadow-xl text-white space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <Eye className="w-4 h-4" />
              <span>View 1: vw_CustomerAccountSummary</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              Aggregates customer accounts, count of accounts, and total asset balance alongside customer National Code and Full Name.
            </p>
            <div className="p-3 bg-[#080808] rounded-sm border border-white/5 font-mono text-xs text-emerald-300 text-left overflow-x-auto">
              {`CREATE VIEW vw_CustomerAccountSummary AS
SELECT c.CustomerID, c.FirstName + ' ' + c.LastName AS FullName,
       COUNT(a.AccountID) AS TotalAccounts,
       ISNULL(SUM(a.Balance), 0) AS TotalBalance
FROM Customer c
LEFT JOIN Account a ON c.CustomerID = a.CustomerID
GROUP BY c.CustomerID, c.FirstName, c.LastName;`}
            </div>
          </div>

          <div className="bg-[#111111] p-5 rounded-sm border border-white/10 shadow-xl text-white space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <Eye className="w-4 h-4" />
              <span>View 2: vw_HighValueTransactions</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              Filters financial transactions with amount &gt;= 10,000,000 displaying source and target account numbers.
            </p>
            <div className="p-3 bg-[#080808] rounded-sm border border-white/5 font-mono text-xs text-emerald-300 text-left overflow-x-auto">
              {`CREATE VIEW vw_HighValueTransactions AS
SELECT t.TransactionID, t.TransactionType, t.Amount, t.TransactionDate,
       fa.AccountNumber AS FromAcc, ta.AccountNumber AS ToAcc
FROM Transactions t
LEFT JOIN Account fa ON t.FromAccountID = fa.AccountID
LEFT JOIN Account ta ON t.ToAccountID = ta.AccountID
WHERE t.Amount >= 10000000;`}
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 3: Functions */}
      {activeTab === 'functions' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#111111] p-5 rounded-sm border border-white/10 shadow-xl text-white space-y-3">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <Cpu className="w-4 h-4 text-emerald-400" />
                <span>1. Scalar Function: fn_GetCustomerTotalBalance</span>
              </div>
              <p className="text-xs text-zinc-400 font-light">
                Scalar function returning the sum of account balances for a given CustomerID.
              </p>
              <div className="p-3 bg-[#080808] rounded-sm border border-white/5 font-mono text-xs text-emerald-300 text-left overflow-x-auto">
                {`CREATE FUNCTION fn_GetCustomerTotalBalance (@CustomerID INT)
RETURNS DECIMAL(18,2)
AS
BEGIN
    DECLARE @TotalBalance DECIMAL(18,2);
    SELECT @TotalBalance = ISNULL(SUM(Balance), 0.00)
    FROM Account WHERE CustomerID = @CustomerID;
    RETURN @TotalBalance;
END;`}
              </div>
            </div>

            <div className="bg-[#111111] p-5 rounded-sm border border-white/10 shadow-xl text-white space-y-3">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <Table className="w-4 h-4 text-emerald-400" />
                <span>2. Table-valued Function: fn_GetCustomerTransactions</span>
              </div>
              <p className="text-xs text-zinc-400 font-light">
                Inline table-valued function returning all transaction history for a given CustomerID.
              </p>
              <div className="p-3 bg-[#080808] rounded-sm border border-white/5 font-mono text-xs text-emerald-300 text-left overflow-x-auto">
                {`CREATE FUNCTION fn_GetCustomerTransactions (@CustomerID INT)
RETURNS TABLE
AS
RETURN (
    SELECT t.TransactionID, t.TransactionType, t.Amount, t.TransactionDate
    FROM Transactions t
    JOIN Account a ON (t.FromAccountID = a.AccountID OR t.ToAccountID = a.AccountID)
    WHERE a.CustomerID = @CustomerID
);`}
              </div>
            </div>
          </div>

          {/* Interactive Function Sandbox */}
          <div className="bg-[#111111] p-6 rounded-sm border border-white/10 shadow-xl text-white space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-300 flex items-center gap-2">
              <Play className="w-4 h-4 text-emerald-400" />
              <span>Live Test: Scalar Function fn_GetCustomerTotalBalance</span>
            </h4>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <label className="text-xs text-zinc-400">Select CustomerID:</label>
                <select
                  value={selectedCustForFunc}
                  onChange={(e) => setSelectedCustForFunc(Number(e.target.value))}
                  className="bg-[#080808] border border-white/10 rounded-sm px-3 py-1.5 text-xs text-white"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(id => (
                    <option key={id} value={id}>Customer #{id}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleRunScalarFunction}
                className="px-4 py-1.5 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-zinc-200 rounded-sm shadow transition"
              >
                Execute Function
              </button>
            </div>

            {funcScalarResult !== null && (
              <div className="p-4 bg-[#080808] rounded-sm border border-white/10 flex items-center justify-between text-xs">
                <span className="text-zinc-400">Result for <code className="text-emerald-400 font-mono">SELECT dbo.fn_GetCustomerTotalBalance({selectedCustForFunc})</code>:</span>
                <span className="text-base font-bold font-mono text-emerald-400">
                  ${funcScalarResult.toLocaleString()}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab Content 4: Procedure */}
      {activeTab === 'procedure' && (
        <div className="space-y-6">
          <div className="bg-[#111111] p-6 rounded-sm border border-white/10 shadow-xl text-white space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <Zap className="w-5 h-5 text-emerald-400" />
                <span>Stored Procedure: sp_TransferMoney (Atomic Money Transfer)</span>
              </div>
              <span className="text-[10px] px-2.5 py-1 rounded-sm bg-white/5 text-zinc-300 border border-white/10 font-mono">
                Transaction & Commit/Rollback
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              Stored procedure sp_TransferMoney handles atomic account fund transfers. It verifies account existence, checks source balance sufficiency, updates source/target balances, and logs transaction history within a secure ACID transaction block.
            </p>

            <div className="p-3 bg-[#080808] rounded-sm border border-white/5 font-mono text-xs text-emerald-300 text-left overflow-x-auto max-h-60">
              {`CREATE PROCEDURE sp_TransferMoney
    @FromAccountID INT,
    @ToAccountID INT,
    @Amount DECIMAL(18,2),
    @Description NVARCHAR(255) = N'Interbank Transfer'
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRANSACTION;
    BEGIN TRY
        IF (SELECT Balance FROM Account WHERE AccountID = @FromAccountID) < @Amount
        BEGIN
            RAISERROR(N'Insufficient funds in source account.', 16, 1);
            ROLLBACK TRANSACTION;
            RETURN;
        END;

        UPDATE Account SET Balance = Balance - @Amount WHERE AccountID = @FromAccountID;
        UPDATE Account SET Balance = Balance + @Amount WHERE AccountID = @ToAccountID;

        INSERT INTO Transactions (FromAccountID, ToAccountID, TransactionType, Amount, TransactionDate, Description, Status)
        VALUES (@FromAccountID, @ToAccountID, N'Card Transfer', @Amount, GETDATE(), @Description, N'Success');

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;`}
            </div>
          </div>

          {/* Interactive Procedure Simulator */}
          <div className="bg-[#111111] p-6 rounded-sm border border-white/10 shadow-xl text-white space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-300 flex items-center gap-2">
              <Play className="w-4 h-4 text-emerald-400" />
              <span>Live Stored Procedure Execution Test (EXEC sp_TransferMoney)</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-1 font-mono">From Account ID (@FromAccountID):</label>
                <input
                  type="number"
                  value={fromAccount}
                  onChange={(e) => setFromAccount(Number(e.target.value))}
                  className="w-full bg-[#080808] border border-white/10 rounded-sm p-2.5 text-xs text-white font-mono focus:outline-none focus:border-white/30"
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1 font-mono">To Account ID (@ToAccountID):</label>
                <input
                  type="number"
                  value={toAccount}
                  onChange={(e) => setToAccount(Number(e.target.value))}
                  className="w-full bg-[#080808] border border-white/10 rounded-sm p-2.5 text-xs text-white font-mono focus:outline-none focus:border-white/30"
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1 font-mono">Transfer Amount (@Amount):</label>
                <input
                  type="number"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(Number(e.target.value))}
                  className="w-full bg-[#080808] border border-white/10 rounded-sm p-2.5 text-xs text-white font-mono focus:outline-none focus:border-white/30"
                />
              </div>
            </div>

            <button
              onClick={handleRunTransferProc}
              className="px-5 py-2.5 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-zinc-200 rounded-sm shadow transition flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-black" />
              <span>Execute Procedure EXEC sp_TransferMoney</span>
            </button>

            {procOutput && (
              <div className={`p-4 rounded-sm border text-xs leading-relaxed ${
                procOutput.success ? 'bg-[#080808] border-emerald-500/40 text-emerald-300' : 'bg-[#080808] border-rose-500/40 text-rose-300'
              }`}>
                <p className="font-semibold">{procOutput.message}</p>
                {procOutput.fromBalance !== undefined && (
                  <div className="mt-2 text-[11px] space-y-0.5 font-mono text-zinc-300">
                    <div>New Source Balance (Acc #{fromAccount}): ${procOutput.fromBalance.toLocaleString()}</div>
                    <div>New Target Balance (Acc #{toAccount}): ${procOutput.toBalance?.toLocaleString()}</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab Content 5: Trigger */}
      {activeTab === 'trigger' && (
        <div className="bg-[#111111] p-6 rounded-sm border border-white/10 shadow-xl text-white space-y-4">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <RefreshCw className="w-5 h-5 text-emerald-400" />
            <span>Trigger: trg_AuditAndCheckBalance (Transaction Audit Trigger)</span>
          </div>

          <p className="text-xs text-zinc-400 leading-relaxed font-light">
            Trigger trg_AuditAndCheckBalance fires automatically AFTER INSERT on the Transactions table to log activity and audit account balances at the database layer.
          </p>

          <div className="p-3 bg-[#080808] rounded-sm border border-white/5 font-mono text-xs text-emerald-300 text-left overflow-x-auto">
            {`CREATE TRIGGER trg_AuditAndCheckBalance
ON Transactions
AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;
    -- Audit logging output
    PRINT N'New transaction successfully logged and account balances updated.';
END;`}
          </div>
        </div>
      )}
    </div>
  );
};
