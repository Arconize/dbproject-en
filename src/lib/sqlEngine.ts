import alasql from 'alasql';
import { initialCustomers, initialBranches, initialAccounts, initialEmployees, initialLoans, initialTransactions } from '../data/bankDatabase';

class BankSQLEngine {
  private isInitialized = false;

  public initDatabase() {
    if (this.isInitialized) return;

    try {
      // Drop existing tables if any
      alasql('DROP TABLE IF EXISTS Transactions');
      alasql('DROP TABLE IF EXISTS Loan');
      alasql('DROP TABLE IF EXISTS Account');
      alasql('DROP TABLE IF EXISTS Employee');
      alasql('DROP TABLE IF EXISTS Customer');
      alasql('DROP TABLE IF EXISTS Branch');

      // Create Tables
      alasql(`
        CREATE TABLE Branch (
          BranchID INT,
          BranchCode STRING,
          BranchName STRING,
          City STRING,
          Address STRING,
          Phone STRING,
          ManagerName STRING
        );
      `);

      alasql(`
        CREATE TABLE Customer (
          CustomerID INT,
          NationalCode STRING,
          FirstName STRING,
          LastName STRING,
          Phone STRING,
          Email STRING,
          Address STRING,
          RegistrationDate STRING
        );
      `);

      alasql(`
        CREATE TABLE Employee (
          EmployeeID INT,
          BranchID INT,
          NationalCode STRING,
          FirstName STRING,
          LastName STRING,
          Position STRING,
          Salary NUMBER,
          HireDate STRING,
          Phone STRING
        );
      `);

      alasql(`
        CREATE TABLE Account (
          AccountID INT,
          AccountNumber STRING,
          CustomerID INT,
          BranchID INT,
          AccountType STRING,
          Balance NUMBER,
          OpeningDate STRING,
          Status STRING
        );
      `);

      alasql(`
        CREATE TABLE Loan (
          LoanID INT,
          CustomerID INT,
          BranchID INT,
          LoanType STRING,
          Amount NUMBER,
          InterestRate NUMBER,
          InstallmentAmount NUMBER,
          TotalInstallments INT,
          RemainingInstallments INT,
          StartDate STRING,
          Status STRING
        );
      `);

      alasql(`
        CREATE TABLE Transactions (
          TransactionID INT,
          FromAccountID INT,
          ToAccountID INT,
          TransactionType STRING,
          Amount NUMBER,
          TransactionDate STRING,
          Description STRING,
          Status STRING
        );
      `);

      // Seed Initial Records
      initialBranches.forEach(b => alasql('INSERT INTO Branch VALUES (?,?,?,?,?,?,?)', [b.BranchID, b.BranchCode, b.BranchName, b.City, b.Address, b.Phone, b.ManagerName]));
      initialCustomers.forEach(c => alasql('INSERT INTO Customer VALUES (?,?,?,?,?,?,?,?)', [c.CustomerID, c.NationalCode, c.FirstName, c.LastName, c.Phone, c.Email, c.Address, c.RegistrationDate]));
      initialEmployees.forEach(e => alasql('INSERT INTO Employee VALUES (?,?,?,?,?,?,?,?,?)', [e.EmployeeID, e.BranchID, e.NationalCode, e.FirstName, e.LastName, e.Position, e.Salary, e.HireDate, e.Phone]));
      initialAccounts.forEach(a => alasql('INSERT INTO Account VALUES (?,?,?,?,?,?,?,?)', [a.AccountID, a.AccountNumber, a.CustomerID, a.BranchID, a.AccountType, a.Balance, a.OpeningDate, a.Status]));
      initialLoans.forEach(l => alasql('INSERT INTO Loan VALUES (?,?,?,?,?,?,?,?,?,?,?)', [l.LoanID, l.CustomerID, l.BranchID, l.LoanType, l.Amount, l.InterestRate, l.InstallmentAmount, l.TotalInstallments, l.RemainingInstallments, l.StartDate, l.Status]));
      initialTransactions.forEach(t => alasql('INSERT INTO Transactions VALUES (?,?,?,?,?,?,?,?)', [t.TransactionID, t.FromAccountID, t.ToAccountID, t.TransactionType, t.Amount, t.TransactionDate, t.Description, t.Status]));

      this.isInitialized = true;
    } catch (err) {
      console.error('Error initializing SQL engine:', err);
    }
  }

  public runQuery(sqlString: string): { success: boolean; data?: any[]; error?: string; rowCount?: number } {
    this.initDatabase();
    try {
      // Normalize T-SQL quirks for alaSQL in-browser execution
      let processedSQL = sqlString
        .replace(/c\.FirstName\s*\+\s*'\s*'\s*\+\s*c\.LastName/gi, "CONCAT(c.FirstName, ' ', c.LastName)")
        .replace(/c\.FirstName\s*\+\s*N'\s*'\s*\+\s*c\.LastName/gi, "CONCAT(c.FirstName, ' ', c.LastName)")
        .replace(/b\.FirstName\s*\+\s*'\s*'\s*\+\s*b\.LastName/gi, "CONCAT(b.FirstName, ' ', b.LastName)")
        .replace(/N'/g, "'");

      // Handle GETDATE()
      processedSQL = processedSQL.replace(/GETDATE\(\)/gi, `'${new Date().toISOString().split('T')[0]}'`);

      const result = alasql(processedSQL);

      if (Array.isArray(result)) {
        return { success: true, data: result, rowCount: result.length };
      } else if (typeof result === 'number') {
        return { success: true, rowCount: result, data: [{ Message: `Operation completed successfully. Rows affected: ${result}` }] };
      } else {
        return { success: true, data: [result], rowCount: 1 };
      }
    } catch (err: any) {
      return { success: false, error: err?.message || String(err) };
    }
  }

  public getTableRows(tableName: string): any[] {
    this.initDatabase();
    try {
      return alasql(`SELECT * FROM ${tableName}`);
    } catch (e) {
      return [];
    }
  }

  public resetDatabase() {
    this.isInitialized = false;
    this.initDatabase();
  }
}

export const sqlEngine = new BankSQLEngine();
