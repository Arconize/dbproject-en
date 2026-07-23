# 🏦 Full Banking System Database (T-SQL & Python)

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

```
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
```

---

## ⚡ Quick Start & Installation

### 1. Database Setup (Microsoft SQL Server or Azure SQL)
1. Open **SQL Server Management Studio (SSMS)** or Azure Data Studio.
2. Execute the scripts in the `sql/` directory in order:
   ```bash
   # Step 1: Create Schema and Constraints
   sqlcmd -S localhost -U sa -P YourPassword -i sql/01_schema_ddl.sql

   # Step 2: Seed Initial Records
   sqlcmd -S localhost -U sa -P YourPassword -i sql/02_seed_data.sql

   # Step 3: Create Views & Stored Procedures
   sqlcmd -S localhost -U sa -P YourPassword -i sql/03_views_procedures.sql
   ```

### 2. Python Environment Setup
1. Clone the repository and navigate into the project directory:
   ```bash
   git clone https://github.com/YOUR_USERNAME/bank-database-system.git
   cd bank-database-system
   ```

2. Create a virtual environment and install requirements:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r python/requirements.txt
   ```

3. Configure connection parameters in `.env`:
   ```bash
   cp python/.env.example python/.env
   # Edit python/.env with your SQL Server host and credentials
   ```

4. Run the Python Banking System CLI:
   ```bash
   python python/bank_system.py
   ```

---

## 📊 Database ER Model & Schema Summary

| Table | Entity Type | Primary Key | Key Attributes | Relationships |
| :--- | :--- | :--- | :--- | :--- |
| **Customer** | Strong | `CustomerID` | `NationalCode`, `FirstName`, `LastName` | Owns Accounts (M:N), Receives Loans (1:N) |
| **Account** | Strong | `AccountID` | `AccountNumber`, `Balance`, `AccountType` | Maintained by Branch (N:1) |
| **Branch** | Strong | `BranchID` | `BranchCode`, `BranchName`, `City` | Employs Staff (1:N), Grants Loans (1:N) |
| **Employee** | Recursive | `EmployeeID` | `Position`, `Salary`, `SupervisorID` | Supervises Employees (1:N) |
| **Loan** | Strong | `LoanID` | `Amount`, `InterestRate`, `Status` | Schedules Installments (1:N) |
| **LoanInstallment** | Weak | `InstallmentID` | `InstallmentNumber` (Partial Key) | Belongs to Loan (N:1, Cascade Delete) |
| **Transactions** | Strong | `TransactionID` | `Amount`, `TransactionType` | Links FromAccount & ToAccount |
| **BankCard** | Strong | `CardID` | `CardNumber`, `CVV2`, `ExpirationDate` | Linked to Account (N:1) |

---

## 🛠️ Key SQL Queries Included

- **Query 16**: Customers with more than 1 account (`JOIN` + `GROUP BY` + `HAVING`)
- **Query 18**: Account distribution across branches (`LEFT JOIN` + `COUNT`)
- **Query 21**: Loan-to-Balance ratios per customer (`JOIN` + Calculations)
- **Query 23**: Employee hierarchical salary comparisons (`SELF JOIN` + Supervisor lookup)
- **Query 27**: Top 3 largest transactions per account (`RANK() OVER (PARTITION BY ...)`)

---

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.
