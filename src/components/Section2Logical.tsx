import React, { useState } from 'react';
import { FileText, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';

export const Section2Logical: React.FC = () => {
  const [activeTableTab, setActiveTableTab] = useState<string>('Customer');

  const tableConstraints = [
    {
      tableName: 'Customer (Customers Table)',
      pk: 'CustomerID (INT IDENTITY)',
      fk: 'None (Independent Primary Entity)',
      unique: 'NationalCode (10-digit Unique National ID)',
      check: 'LEN(NationalCode) = 10',
      defaultVal: 'RegistrationDate = GETDATE()',
      notNull: 'FirstName, LastName, NationalCode, Phone, RegistrationDate',
    },
    {
      tableName: 'Account (Bank Accounts Table)',
      pk: 'AccountID (INT IDENTITY 101)',
      fk: 'BranchID -> Branch(BranchID)',
      unique: 'AccountNumber (16-digit Account Number)',
      check: "Balance >= 0.00, AccountType IN ('Checking', 'Savings', 'Deposit'), Status IN ('Active', 'Blocked', 'Closed')",
      defaultVal: "Balance = 0.00, OpeningDate = GETDATE(), Status = 'Active'",
      notNull: 'AccountNumber, BranchID, AccountType, Balance, Status',
    },
    {
      tableName: 'CustomerAccount (Account Ownership N:M)',
      pk: 'Compound PK: (CustomerID, AccountID)',
      fk: 'CustomerID -> Customer, AccountID -> Account',
      unique: 'None (Compound PK is unique)',
      check: 'OwnershipPercentage BETWEEN 0.01 AND 100.00',
      defaultVal: 'OwnershipPercentage = 100.00, IsPrimaryOwner = 1',
      notNull: 'CustomerID, AccountID, OwnershipPercentage, IsPrimaryOwner',
    },
    {
      tableName: 'Branch (Bank Branches Table)',
      pk: 'BranchID (INT IDENTITY)',
      fk: 'ManagerID -> Employee(EmployeeID)',
      unique: 'BranchCode (Branch Code like BR001)',
      check: 'LEN(BranchCode) >= 3',
      defaultVal: 'None',
      notNull: 'BranchCode, BranchName, City, Address, Phone',
    },
    {
      tableName: 'Employee (Bank Staff Table)',
      pk: 'EmployeeID (INT IDENTITY)',
      fk: 'BranchID -> Branch(BranchID), SupervisorID -> Employee(EmployeeID)',
      unique: 'NationalCode (Unique National ID)',
      check: 'Salary > 0, LEN(NationalCode) = 10',
      defaultVal: 'Salary = 15000000.00, HireDate = GETDATE()',
      notNull: 'BranchID, NationalCode, FirstName, LastName, Position, Salary, Phone',
    },
    {
      tableName: 'Loan (Credit Loans Table)',
      pk: 'LoanID (INT IDENTITY)',
      fk: 'CustomerID -> Customer(CustomerID), BranchID -> Branch(BranchID)',
      unique: 'None',
      check: "Amount > 0, InterestRate BETWEEN 0 AND 100, Status IN ('Active', 'Settled', 'Overdue')",
      defaultVal: "InterestRate = 18.00, StartDate = GETDATE(), Status = 'Active'",
      notNull: 'CustomerID, BranchID, LoanType, Amount, InstallmentAmount, TotalInstallments',
    },
    {
      tableName: 'LoanGuarantor (Loan Guarantors N:M)',
      pk: 'Compound PK: (LoanID, GuarantorCustomerID)',
      fk: 'LoanID -> Loan, GuarantorCustomerID -> Customer',
      unique: 'None',
      check: 'GuaranteeAmount > 0',
      defaultVal: 'ApprovalDate = GETDATE()',
      notNull: 'LoanID, GuarantorCustomerID, GuaranteeAmount, GuaranteeType',
    },
    {
      tableName: 'LoanInstallment (Loan Installments - Weak)',
      pk: 'Compound PK: (LoanID, InstallmentNumber)',
      fk: 'LoanID -> Loan(LoanID) ON DELETE CASCADE',
      unique: 'None',
      check: 'Amount > 0, PaidAmount >= 0',
      defaultVal: "PaidAmount = 0.00, Status = 'Pending'",
      notNull: 'LoanID, InstallmentNumber, DueDate, Amount, Status',
    },
    {
      tableName: 'Transactions (Transactions Table)',
      pk: 'TransactionID (INT IDENTITY 1001)',
      fk: 'FromAccountID -> Account(AccountID), ToAccountID -> Account(AccountID)',
      unique: 'TrackingCode (Unique Tracking Reference)',
      check: 'Amount > 0',
      defaultVal: "TransactionDate = GETDATE(), Status = 'Success'",
      notNull: 'TransactionType, Amount, TransactionDate, TrackingCode, Status',
    },
    {
      tableName: 'BankCard (Bank Debit Cards Table)',
      pk: 'CardID (INT IDENTITY)',
      fk: 'AccountID -> Account(AccountID)',
      unique: 'CardNumber (16-digit Card Number)',
      check: 'LEN(CardNumber) = 16, LEN(CVV2) BETWEEN 3 AND 4',
      defaultVal: "Status = 'Active'",
      notNull: 'AccountID, CardNumber, CVV2, ExpirationDate, PinHash, Status',
    },
  ];

  const activeConstraint = tableConstraints.find(t => t.tableName.includes(activeTableTab)) || tableConstraints[0];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-[#111111] p-6 rounded-sm border border-white/10 shadow-xl text-white">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-medium uppercase tracking-[0.2em]">
            <FileText className="w-4 h-4" />
            <span>Section 2: Logical Design & Normalization (Relational Schema & 3NF)</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">ER to Relational Schema Mapping & 3NF Normalization Analysis</h2>
          <p className="text-xs text-zinc-400 max-w-3xl leading-relaxed font-light">
            Conversion of conceptual ER entities and relationships into normalized relational database tables. Eliminates data redundancy, insertion/deletion anomalies, and transitive dependencies up to Third Normal Form (3NF), defining explicit table constraints.
          </p>
        </div>
      </div>

      {/* 3NF Normalization Steps */}
      <div className="bg-[#111111] rounded-sm border border-white/10 p-6 shadow-xl text-white space-y-4">
        <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-300 flex items-center gap-2 border-b border-white/5 pb-3">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>Bank Database Normalization Process (1NF to 3NF)</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-sm bg-[#080808] border border-white/5 space-y-2">
            <div className="flex items-center justify-between text-emerald-400 font-bold text-xs">
              <span>First Normal Form (1NF)</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-xs text-zinc-200 font-semibold">Atomic Values & Elimination of Repeating Groups</p>
            <p className="text-[11px] text-zinc-400 leading-relaxed font-light">
              All column values are strictly atomic. Multi-valued attributes like phone numbers and composite addresses are decomposed into dedicated atomic structures or child relation tables.
            </p>
          </div>

          <div className="p-4 rounded-sm bg-[#080808] border border-white/5 space-y-2">
            <div className="flex items-center justify-between text-emerald-400 font-bold text-xs">
              <span>Second Normal Form (2NF)</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-xs text-zinc-200 font-semibold">Elimination of Partial Key Dependencies</p>
            <p className="text-[11px] text-zinc-400 leading-relaxed font-light">
              Since all primary keys are defined as single-column surrogate IDENTITY keys, no non-key attribute suffers from partial dependency on a subset of a composite primary key.
            </p>
          </div>

          <div className="p-4 rounded-sm bg-[#080808] border border-white/5 space-y-2">
            <div className="flex items-center justify-between text-emerald-400 font-bold text-xs">
              <span>Third Normal Form (3NF)</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-xs text-zinc-200 font-semibold">Elimination of Transitive Dependencies</p>
            <p className="text-[11px] text-zinc-400 leading-relaxed font-light">
              Branch details (such as branch name and city) are separated from Customer and Account tables into an independent Branch table, ensuring non-key fields depend solely on the primary key.
            </p>
          </div>
        </div>
      </div>

      {/* Constraints Specification Matrix */}
      <div className="bg-[#111111] rounded-sm border border-white/10 p-6 shadow-xl text-white space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-white/5">
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-300 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Table Constraints Matrix</span>
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Specification of Primary Key, Foreign Key, Unique, Check, Default, and Not Null rules for each database table.
            </p>
          </div>
        </div>

        {/* Table Selector Tabs */}
        <div className="flex flex-wrap gap-2">
          {tableConstraints.map((t, idx) => {
            const shortName = t.tableName.split(' ')[0];
            const isSelected = activeTableTab === shortName;
            return (
              <button
                key={idx}
                onClick={() => setActiveTableTab(shortName)}
                className={`px-3.5 py-2 rounded-sm text-xs font-semibold border transition ${
                  isSelected
                    ? 'bg-white text-black border-white shadow font-bold'
                    : 'bg-[#080808] text-zinc-400 border-white/5 hover:text-white hover:bg-white/5'
                }`}
              >
                {t.tableName}
              </button>
            );
          })}
        </div>

        {/* Selected Table Constraints Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-sm bg-[#080808] border border-white/5 space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">1. Primary Key</span>
            <p className="text-xs font-mono font-semibold text-white">{activeConstraint.pk}</p>
            <p className="text-[11px] text-zinc-400 font-light">Uniquely identifies each record in the table.</p>
          </div>

          <div className="p-4 rounded-sm bg-[#080808] border border-white/5 space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">2. Foreign Key</span>
            <p className="text-xs font-mono font-semibold text-white">{activeConstraint.fk}</p>
            <p className="text-[11px] text-zinc-400 font-light">Enforces referential integrity across related tables.</p>
          </div>

          <div className="p-4 rounded-sm bg-[#080808] border border-white/5 space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">3. Unique Constraint</span>
            <p className="text-xs font-mono font-semibold text-white">{activeConstraint.unique}</p>
            <p className="text-[11px] text-zinc-400 font-light">Prevents duplicate values in fields like National Code or Account Number.</p>
          </div>

          <div className="p-4 rounded-sm bg-[#080808] border border-white/5 space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">4. Check Constraint</span>
            <p className="text-xs font-mono font-semibold text-white">{activeConstraint.check}</p>
            <p className="text-[11px] text-zinc-400 font-light">Validates domain range constraints (e.g. non-negative balances or string lengths).</p>
          </div>

          <div className="p-4 rounded-sm bg-[#080808] border border-white/5 space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">5. Default Constraint</span>
            <p className="text-xs font-mono font-semibold text-white">{activeConstraint.defaultVal}</p>
            <p className="text-[11px] text-zinc-400 font-light">Injects default values for timestamps or initial status values.</p>
          </div>

          <div className="p-4 rounded-sm bg-[#080808] border border-white/5 space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">6. Not Null Constraint</span>
            <p className="text-xs font-mono font-semibold text-white">{activeConstraint.notNull}</p>
            <p className="text-[11px] text-zinc-400 font-light">Mandates presence of value for essential entity attributes.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
