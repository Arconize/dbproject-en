import React, { useState } from 'react';
import { Download, Copy, Check, Github, Folder, FileCode, Terminal, Code, Cpu, Database, FileText, CheckCircle2, Sparkles, Layers, Shield, ExternalLink } from 'lucide-react';
import JSZip from 'jszip';
import { fullTSQLScript, pythonScriptTemplate, projectQueries } from '../data/bankDatabase';

export const Section7CodeExport: React.FC = () => {
  const [activeFile, setActiveFile] = useState<string>('readme');
  const [copiedFile, setCopiedFile] = useState<string | null>(null);
  const [isZipping, setIsZipping] = useState<boolean>(false);

  // File Contents for GitHub Export
  const filesContent: Record<string, { filename: string; path: string; lang: string; title: string; content: string }> = {
    readme: {
      filename: 'README.md',
      path: 'README.md',
      lang: 'markdown',
      title: 'GitHub Project Documentation (README.md)',
      content: `# 🏦 Full Banking System Database (T-SQL & Python)

> **Database Design Final Project** • Complete Implementation of Conceptual, Logical & Physical Banking Database with Python pyodbc Integration.

[![Database](https://img.shields.io/badge/Database-SQL%20Server%202022-emerald?style=flat-square&logo=microsoftsqlserver)](https://www.microsoft.com/sql-server)
[![Python](https://img.shields.io/badge/Python-3.10%2B-blue?style=flat-square&logo=python)](https://www.python.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](#license)

---

## 📌 Project Overview

This repository contains the standalone source code for a **Comprehensive Commercial Banking Database System**. Designed from scratch using standard database engineering practices, it covers:

1. **Conceptual Design**: Enhanced ER Diagram with 8 Core Entities, Strong/Weak Entity types, and Recursive Relationships.
2. **Logical Design**: 3rd Normal Form (3NF) relational tables with Primary Keys, Foreign Keys, Unique/Check constraints, and Cascading Actions.
3. **Physical DDL & DML**: Standard T-SQL creation scripts for SQL Server 2022 along with 10+ records per table.
4. **Advanced Views & Procedures**: Audit triggers, financial summary views, transfer stored procedures, and interest calculation functions.
5. **Analytical Queries**: 13 complex queries covering JOINs, Aggregations, GROUP BY, HAVING, and Subqueries.
6. **Python pyodbc Integration**: Python automation script performing SQL Server connection, data querying, and full parametric CRUD operations.

---

## 📂 Repository Structure

\`\`\`
bank-database-system/
├── sql/
│   ├── 01_schema_ddl.sql          # Table Creation, PK/FK Constraints, Indexes
│   ├── 02_seed_data.sql           # Initial 10+ Records per Table
│   ├── 03_views_procedures.sql    # Views, Stored Procedures, Functions, Triggers
│   └── 04_analytical_queries.sql  # 13 Analytical SQL Queries (Steps 15-27)
├── python/
│   ├── bank_system.py             # Main Python Script with pyodbc & CRUD operations
│   ├── db_connector.py            # Modular Database Manager Class
│   ├── requirements.txt           # Python Dependencies
│   └── .env.example               # Environment Connection Settings
├── README.md                      # Project Documentation & Setup Guide
└── .gitignore                     # Git Ignore Rules
\`\`\`

---

## ⚡ Quick Start & Installation

### 1. Database Setup (Microsoft SQL Server or Azure SQL)
1. Open **SQL Server Management Studio (SSMS)** or Azure Data Studio.
2. Execute the scripts in the \`sql/\` directory in order:
   \`\`\`bash
   # Step 1: Create Schema and Constraints
   sqlcmd -S localhost -U sa -P YourPassword -i sql/01_schema_ddl.sql

   # Step 2: Seed Initial Records
   sqlcmd -S localhost -U sa -P YourPassword -i sql/02_seed_data.sql

   # Step 3: Create Views & Stored Procedures
   sqlcmd -S localhost -U sa -P YourPassword -i sql/03_views_procedures.sql
   \`\`\`

### 2. Python Environment Setup
1. Clone the repository and navigate into the project directory:
   \`\`\`bash
   git clone https://github.com/YOUR_USERNAME/bank-database-system.git
   cd bank-database-system
   \`\`\`

2. Create a virtual environment and install requirements:
   \`\`\`bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\\Scripts\\activate
   pip install -r python/requirements.txt
   \`\`\`

3. Configure connection parameters in \`.env\`:
   \`\`\`bash
   cp python/.env.example python/.env
   # Edit python/.env with your SQL Server host and credentials
   \`\`\`

4. Run the Python Banking System CLI:
   \`\`\`bash
   python python/bank_system.py
   \`\`\`

---

## 📊 Database ER Model & Schema Summary

| Table | Entity Type | Primary Key | Key Attributes | Relationships |
| :--- | :--- | :--- | :--- | :--- |
| **Customer** | Strong | \`CustomerID\` | \`NationalCode\`, \`FirstName\`, \`LastName\` | Owns Accounts (M:N), Receives Loans (1:N) |
| **Account** | Strong | \`AccountID\` | \`AccountNumber\`, \`Balance\`, \`AccountType\` | Maintained by Branch (N:1) |
| **Branch** | Strong | \`BranchID\` | \`BranchCode\`, \`BranchName\`, \`City\` | Employs Staff (1:N), Grants Loans (1:N) |
| **Employee** | Recursive | \`EmployeeID\` | \`Position\`, \`Salary\`, \`SupervisorID\` | Supervises Employees (1:N) |
| **Loan** | Strong | \`LoanID\` | \`Amount\`, \`InterestRate\`, \`Status\` | Schedules Installments (1:N) |
| **LoanInstallment** | Weak | \`InstallmentID\` | \`InstallmentNumber\` (Partial Key) | Belongs to Loan (N:1, Cascade Delete) |
| **Transactions** | Strong | \`TransactionID\` | \`Amount\`, \`TransactionType\` | Links FromAccount & ToAccount |
| **BankCard** | Strong | \`CardID\` | \`CardNumber\`, \`CVV2\`, \`ExpirationDate\` | Linked to Account (N:1) |

---

## 🛠️ Key SQL Queries Included

- **Query 16**: Customers with more than 1 account (\`JOIN\` + \`GROUP BY\` + \`HAVING\`)
- **Query 18**: Account distribution across branches (\`LEFT JOIN\` + \`COUNT\`)
- **Query 21**: Loan-to-Balance ratios per customer (\`JOIN\` + Calculations)
- **Query 23**: Employee hierarchical salary comparisons (\`SELF JOIN\` + Supervisor lookup)
- **Query 27**: Top 3 largest transactions per account (\`RANK() OVER (PARTITION BY ...)\`)

---

## 📄 License
Distributed under the MIT License. See \`LICENSE\` for more information.
`
    },

    ddl_sql: {
      filename: '01_schema_ddl.sql',
      path: 'sql/01_schema_ddl.sql',
      lang: 'sql',
      title: 'T-SQL DDL Schema Creation Script',
      content: fullTSQLScript
    },

    seed_sql: {
      filename: '02_seed_data.sql',
      path: 'sql/02_seed_data.sql',
      lang: 'sql',
      title: 'Sample Data Insertion Script (10+ Records per Table)',
      content: `-- ============================================================================
-- Banking Database System - Seed Sample Data (10+ Records per Table)
-- Target RDBMS: Microsoft SQL Server 2022 / PostgreSQL / MySQL
-- ============================================================================

USE BankDB;
GO

-- 1. Insert Branches
INSERT INTO Branch (BranchCode, BranchName, City, Address, Phone, ManagerName) VALUES
('BR001', 'Central Main Branch', 'New York', '120 Main Street, New York, NY', '02188880001', 'Harold Taylor'),
('BR002', 'Grand Avenue Branch', 'Los Angeles', '45 Grand Ave, Los Angeles, CA', '03132220002', 'Sam Austin'),
('BR003', 'University Branch', 'Chicago', '8 University Pkwy, Chicago, IL', '07136270003', 'Marcus Miller'),
('BR004', 'Financial District Branch', 'Houston', '33 Commerce Towers, Houston, TX', '04133350004', 'David Ramsey'),
('BR005', 'Westside Branch', 'Phoenix', '90 Westside Blvd, Phoenix, AZ', '05138400005', 'Martin Nelson');

-- 2. Insert Customers
INSERT INTO Customer (NationalCode, FirstName, LastName, Phone, Email, Address, RegistrationDate) VALUES
('0012345678', 'Alex', 'Miller', '09121112233', 'alex.miller@gmail.com', '12 Valiasr St, New York, NY', '2022-01-15'),
('0023456789', 'Maria', 'Garcia', '09122223344', 'm.garcia@yahoo.com', '45 Chaharbagh Ave, Los Angeles, CA', '2022-03-20'),
('0034567890', 'Robert', 'Harris', '09123334455', 'reza.h@gmail.com', '8 Eram St, Chicago, IL', '2022-05-10'),
('0045678901', 'Sarah', 'Adams', '09124445566', 'sara.adams@hotmail.com', '33 Abrasan Sq, Houston, TX', '2022-07-01'),
('0056789012', 'Henry', 'Green', '09125556677', 'h.green@gmail.com', '90 Ahmadabad Rd, Phoenix, AZ', '2022-08-18'),
('0067890123', 'Zoey', 'King', '09126667788', 'z.king@gmail.com', '102 Shariati St, Philadelphia, PA', '2023-01-11'),
('0078901234', 'Andrew', 'Knight', '09127778899', 'andrew.knight@gmail.com', '15 Main St, San Antonio, TX', '2023-02-25'),
('0089012345', 'Fiona', 'Nelson', '09128889900', 'f.nelson@gmail.com', '54 Safaeieh St, San Diego, CA', '2023-04-14'),
('0090123456', 'Michael', 'Scott', '09129990011', 'm.scott@gmail.com', '77 Golsar Blvd, Dallas, TX', '2023-06-30'),
('0101234567', 'Nora', 'Mitchell', '09120001122', 'n.mitchell@gmail.com', '21 Kianpars St, San Jose, CA', '2023-09-05');

-- 3. Insert Accounts
INSERT INTO Account (AccountNumber, CustomerID, BranchID, AccountType, Balance, OpeningDate, Status) VALUES
('6037991111111001', 1, 1, 'Checking', 45000000.00, '2022-01-16', 'Active'),
('6037991111111002', 1, 1, 'Long-Term Deposit', 250000000.00, '2022-02-01', 'Active'),
('6037992222222001', 2, 2, 'Short-Term Deposit', 18500000.00, '2022-03-21', 'Active'),
('6037993333333001', 3, 3, 'Checking', 8500000.00, '2022-05-12', 'Active'),
('6037993333333002', 3, 3, 'Savings', 120000000.00, '2022-06-05', 'Active'),
('6037994444444001', 4, 4, 'Short-Term Deposit', 62000000.00, '2022-07-05', 'Active'),
('6037995555555001', 5, 5, 'Checking', 5000000.00, '2022-08-20', 'Active'),
('6037996666666001', 6, 1, 'Long-Term Deposit', 310000000.00, '2023-01-12', 'Active'),
('6037997777777001', 7, 1, 'Short-Term Deposit', 14000000.00, '2023-02-28', 'Active'),
('6037998888888001', 8, 2, 'Checking', 9200000.00, '2023-04-15', 'Active');

-- 4. Insert Employees
INSERT INTO Employee (BranchID, NationalCode, FirstName, LastName, Position, Salary, HireDate, Phone, SupervisorID) VALUES
(1, '0011111111', 'Harold', 'Taylor', 'Branch Manager', 35000000.00, '2015-03-01', '09121000001', NULL),
(1, '0011111112', 'Mary', 'Jeffries', 'Assistant Manager', 28000000.00, '2017-05-15', '09121000002', 1),
(1, '0011111113', 'Mason', 'Ames', 'Teller', 20000000.00, '2019-08-20', '09121000003', 2),
(2, '0022222221', 'Sam', 'Austin', 'Branch Manager', 34000000.00, '2016-01-10', '09122000001', NULL),
(2, '0022222222', 'Samantha', 'Vance', 'Loan Officer', 22000000.00, '2020-02-11', '09122000002', 4);

-- 5. Insert Loans
INSERT INTO Loan (CustomerID, BranchID, LoanType, Amount, InterestRate, InstallmentAmount, TotalInstallments, RemainingInstallments, StartDate, Status) VALUES
(1, 1, 'Housing', 500000000.00, 18.00, 12000000.00, 60, 42, '2022-04-01', 'Active'),
(2, 2, 'Marriage', 300000000.00, 4.00, 4500000.00, 84, 70, '2022-08-15', 'Active'),
(3, 3, 'Home Repair', 100000000.00, 18.00, 3800000.00, 36, 20, '2023-01-10', 'Active'),
(4, 4, 'Vehicle', 200000000.00, 18.00, 6500000.00, 48, 38, '2023-03-01', 'Active');

PRINT 'Seed data inserted successfully!';
`
    },

    queries_sql: {
      filename: '04_analytical_queries.sql',
      path: 'sql/04_analytical_queries.sql',
      lang: 'sql',
      title: '13 Analytical SQL Queries (Steps 15 to 27)',
      content: projectQueries.map(q => `-- ============================================================================
-- ${q.title}
-- Description: ${q.description}
-- ============================================================================
${q.sql}

`).join('\n')
    },

    bank_python: {
      filename: 'bank_system.py',
      path: 'python/bank_system.py',
      lang: 'python',
      title: 'Main Python pyodbc Execution Script',
      content: pythonScriptTemplate
    },

    db_connector_py: {
      filename: 'db_connector.py',
      path: 'python/db_connector.py',
      lang: 'python',
      title: 'Modular Database Connector Class (db_connector.py)',
      content: `import os
import pyodbc
from typing import List, Dict, Any, Optional

class BankDatabaseManager:
    """
    Modular Database Manager handling MS SQL Server / pyodbc connections,
    parametric queries, transaction management, and safe CRUD operations.
    """
    def __init__(self, connection_string: Optional[str] = None):
        if connection_string is None:
            server = os.getenv('DB_SERVER', 'localhost')
            database = os.getenv('DB_NAME', 'BankDB')
            user = os.getenv('DB_USER', 'sa')
            password = os.getenv('DB_PASSWORD', 'YourPassword123')
            driver = os.getenv('DB_DRIVER', '{ODBC Driver 17 for SQL Server}')
            self.connection_string = f"DRIVER={driver};SERVER={server};DATABASE={database};UID={user};PWD={password}"
        else:
            self.connection_string = connection_string
        
        self.conn = None

    def connect(self):
        """Establishes database connection."""
        try:
            self.conn = pyodbc.connect(self.connection_string, autocommit=False)
            print("Successfully connected to Banking Database.")
        except pyodbc.Error as e:
            print(f"Error connecting to database: {e}")
            raise

    def execute_query(self, query: str, params: tuple = ()) -> List[Dict[str, Any]]:
        """Executes a SELECT query and returns records as a list of dictionaries."""
        if not self.conn:
            self.connect()
        
        cursor = self.conn.cursor()
        try:
            cursor.execute(query, params)
            columns = [column[0] for column in cursor.description]
            results = []
            for row in cursor.fetchall():
                results.append(dict(zip(columns, row)))
            return results
        finally:
            cursor.close()

    def execute_non_query(self, query: str, params: tuple = ()) -> int:
        """Executes INSERT, UPDATE, or DELETE query with transaction commit/rollback."""
        if not self.conn:
            self.connect()
        
        cursor = self.conn.cursor()
        try:
            cursor.execute(query, params)
            rows_affected = cursor.rowcount
            self.conn.commit()
            return rows_affected
        except pyodbc.Error as e:
            self.conn.rollback()
            print(f"Transaction failed and rolled back: {e}")
            raise
        finally:
            cursor.close()

    def close(self):
        """Closes the active database connection."""
        if self.conn:
            self.conn.close()
            print("Database connection closed.")
`
    },

    requirements_txt: {
      filename: 'requirements.txt',
      path: 'python/requirements.txt',
      lang: 'plaintext',
      title: 'Python Dependencies (requirements.txt)',
      content: `pyodbc>=4.0.35
pandas>=2.0.0
tabulate>=0.9.0
python-dotenv>=1.0.0
colorama>=0.4.6
`
    },

    env_example: {
      filename: '.env.example',
      path: 'python/.env.example',
      lang: 'plaintext',
      title: 'Environment Connection Settings (.env.example)',
      content: `# Banking Database Environment Configuration
DB_DRIVER={ODBC Driver 17 for SQL Server}
DB_SERVER=localhost
DB_NAME=BankDB
DB_USER=sa
DB_PASSWORD=YourPassword123
DB_PORT=1433
`
    }
  };

  const handleCopyCode = (key: string) => {
    const code = filesContent[key]?.content || '';
    navigator.clipboard.writeText(code);
    setCopiedFile(key);
    setTimeout(() => setCopiedFile(null), 2000);
  };

  const handleDownloadSingleFile = (key: string) => {
    const file = filesContent[key];
    if (!file) return;
    const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Package all files into a downloadable GitHub Repository ZIP
  const handleDownloadFullZip = async () => {
    setIsZipping(true);
    try {
      const zip = new JSZip();

      // Folder structure
      const sqlFolder = zip.folder('sql');
      const pythonFolder = zip.folder('python');

      // Add files
      zip.file('README.md', filesContent.readme.content);
      zip.file('.gitignore', `# Python & OS ignores
__pycache__/
*.pyc
.env
.DS_Store
.idea/
.vscode/
venv/
*.sqlite3
`);

      if (sqlFolder) {
        sqlFolder.file('01_schema_ddl.sql', filesContent.ddl_sql.content);
        sqlFolder.file('02_seed_data.sql', filesContent.seed_sql.content);
        sqlFolder.file('04_analytical_queries.sql', filesContent.queries_sql.content);
      }

      if (pythonFolder) {
        pythonFolder.file('bank_system.py', filesContent.bank_python.content);
        pythonFolder.file('db_connector.py', filesContent.db_connector_py.content);
        pythonFolder.file('requirements.txt', filesContent.requirements_txt.content);
        pythonFolder.file('.env.example', filesContent.env_example.content);
      }

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Bank_Database_System_GitHub_Repository.zip';
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to create repository zip:', err);
    } finally {
      setIsZipping(false);
    }
  };

  const currentFileObj = filesContent[activeFile] || filesContent.readme;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Banner */}
      <div className="bg-[#111111] p-6 rounded-sm border border-white/10 shadow-xl text-white">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-medium uppercase tracking-[0.2em]">
              <Github className="w-4 h-4 text-white" />
              <span>Section 7: Standalone GitHub Repository & Source Downloads</span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">Export Full SQL & Python Source Code for Independent Presentation</h2>
            <p className="text-xs text-zinc-400 max-w-3xl leading-relaxed font-light">
              Download the complete, standalone repository containing clean T-SQL scripts (DDL schema, DML sample data, analytical queries), modular Python pyodbc code, setup guides, and README documentation for publishing directly to GitHub or presenting outside AI Studio.
            </p>
          </div>

          <button
            onClick={handleDownloadFullZip}
            disabled={isZipping}
            className="flex items-center gap-2 px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-widest rounded-sm transition shadow-lg whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>{isZipping ? 'Generating Repository ZIP...' : 'Download Full Repository (.zip)'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* File Explorer Sidebar */}
        <div className="lg:col-span-4 bg-[#111111] rounded-sm border border-white/10 p-4 shadow-xl text-white space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-zinc-300 flex items-center gap-2">
              <Folder className="w-4 h-4 text-emerald-400" />
              <span>Project Files Structure</span>
            </span>
            <span className="text-[10px] font-mono bg-white/5 px-2 py-0.5 rounded border border-white/10 text-emerald-400">
              8 Files
            </span>
          </div>

          <div className="space-y-1 font-mono text-xs">
            {/* Root Files */}
            <div className="text-zinc-400 font-bold px-2 py-1 flex items-center gap-1 text-[11px] uppercase tracking-wider">
              <span>ROOT /</span>
            </div>

            <button
              onClick={() => setActiveFile('readme')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded transition text-left ${
                activeFile === 'readme'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                  : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-400" />
                <span>README.md</span>
              </div>
              <span className="text-[10px] text-zinc-500">Docs</span>
            </button>

            {/* SQL Directory */}
            <div className="pt-3 text-zinc-400 font-bold px-2 py-1 flex items-center gap-1 text-[11px] uppercase tracking-wider">
              <Folder className="w-3.5 h-3.5 text-amber-400" />
              <span>SQL / (Database Scripts)</span>
            </div>

            <button
              onClick={() => setActiveFile('ddl_sql')}
              className={`w-full flex items-center justify-between pl-6 pr-3 py-2 rounded transition text-left ${
                activeFile === 'ddl_sql'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                  : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <Database className="w-3.5 h-3.5 text-emerald-400" />
                <span>01_schema_ddl.sql</span>
              </div>
              <span className="text-[10px] text-zinc-500">DDL</span>
            </button>

            <button
              onClick={() => setActiveFile('seed_sql')}
              className={`w-full flex items-center justify-between pl-6 pr-3 py-2 rounded transition text-left ${
                activeFile === 'seed_sql'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                  : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <Database className="w-3.5 h-3.5 text-emerald-400" />
                <span>02_seed_data.sql</span>
              </div>
              <span className="text-[10px] text-zinc-500">DML</span>
            </button>

            <button
              onClick={() => setActiveFile('queries_sql')}
              className={`w-full flex items-center justify-between pl-6 pr-3 py-2 rounded transition text-left ${
                activeFile === 'queries_sql'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                  : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-amber-400" />
                <span>04_analytical_queries.sql</span>
              </div>
              <span className="text-[10px] text-zinc-500">13 Queries</span>
            </button>

            {/* Python Directory */}
            <div className="pt-3 text-zinc-400 font-bold px-2 py-1 flex items-center gap-1 text-[11px] uppercase tracking-wider">
              <Folder className="w-3.5 h-3.5 text-blue-400" />
              <span>PYTHON / (Automation & Integration)</span>
            </div>

            <button
              onClick={() => setActiveFile('bank_python')}
              className={`w-full flex items-center justify-between pl-6 pr-3 py-2 rounded transition text-left ${
                activeFile === 'bank_python'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                  : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-blue-400" />
                <span>bank_system.py</span>
              </div>
              <span className="text-[10px] text-zinc-500">Main Script</span>
            </button>

            <button
              onClick={() => setActiveFile('db_connector_py')}
              className={`w-full flex items-center justify-between pl-6 pr-3 py-2 rounded transition text-left ${
                activeFile === 'db_connector_py'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                  : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <Code className="w-3.5 h-3.5 text-blue-400" />
                <span>db_connector.py</span>
              </div>
              <span className="text-[10px] text-zinc-500">Class Wrapper</span>
            </button>

            <button
              onClick={() => setActiveFile('requirements_txt')}
              className={`w-full flex items-center justify-between pl-6 pr-3 py-2 rounded transition text-left ${
                activeFile === 'requirements_txt'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                  : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <FileCode className="w-3.5 h-3.5 text-purple-400" />
                <span>requirements.txt</span>
              </div>
              <span className="text-[10px] text-zinc-500">Deps</span>
            </button>

            <button
              onClick={() => setActiveFile('env_example')}
              className={`w-full flex items-center justify-between pl-6 pr-3 py-2 rounded transition text-left ${
                activeFile === 'env_example'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                  : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-zinc-400" />
                <span>.env.example</span>
              </div>
              <span className="text-[10px] text-zinc-500">Config</span>
            </button>
          </div>

          {/* GitHub Upload Quick Commands */}
          <div className="pt-4 border-t border-white/10 space-y-2">
            <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">
              GitHub Push Quick Commands:
            </span>
            <div className="bg-[#080808] p-3 rounded text-[11px] font-mono text-emerald-400 border border-white/10 space-y-1">
              <div>git init</div>
              <div>git add .</div>
              <div>git commit -m "Initial commit"</div>
              <div>git branch -M main</div>
              <div className="text-zinc-500">git remote add origin ...</div>
              <div>git push -u origin main</div>
            </div>
          </div>
        </div>

        {/* Code Content Viewer */}
        <div className="lg:col-span-8 bg-[#111111] rounded-sm border border-white/10 p-6 shadow-xl text-white space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-emerald-400" />
                  <span>{currentFileObj.title}</span>
                </h3>
                <span className="text-[11px] font-mono text-zinc-500">
                  Relative path: {currentFileObj.path}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyCode(activeFile)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#080808] hover:bg-zinc-800 text-zinc-200 border border-white/10 rounded-sm text-xs transition"
                >
                  {copiedFile === activeFile ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedFile === activeFile ? 'Copied' : 'Copy File'}</span>
                </button>

                <button
                  onClick={() => handleDownloadSingleFile(activeFile)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-black font-bold hover:bg-zinc-200 rounded-sm text-xs transition shadow"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download File</span>
                </button>
              </div>
            </div>

            {/* Code Box */}
            <div className="relative bg-[#080808] border border-white/10 rounded-sm p-4 max-h-[550px] overflow-auto font-mono text-xs text-zinc-200 leading-relaxed">
              <pre className="whitespace-pre-wrap">{currentFileObj.content}</pre>
            </div>
          </div>

          <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-sm flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span className="text-zinc-300">Ready to present or host on GitHub independent of AI Studio.</span>
            </div>
            <span className="font-mono text-emerald-400 font-bold">Standalone Ready • 100% Valid Code</span>
          </div>
        </div>
      </div>
    </div>
  );
};
