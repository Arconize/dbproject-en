export interface Customer {
  CustomerID: number;
  NationalCode: string;
  FirstName: string;
  LastName: string;
  Phone: string;
  Email: string;
  Address: string;
  RegistrationDate: string;
}

export interface Branch {
  BranchID: number;
  BranchCode: string;
  BranchName: string;
  City: string;
  Address: string;
  Phone: string;
  ManagerName: string;
}

export interface Account {
  AccountID: number;
  AccountNumber: string;
  CustomerID: number;
  BranchID: number;
  AccountType: 'Checking' | 'Savings' | 'Short-Term Deposit' | 'Long-Term Deposit';
  Balance: number;
  OpeningDate: string;
  Status: 'Active' | 'Blocked' | 'Closed';
}

export interface Employee {
  EmployeeID: number;
  BranchID: number;
  NationalCode: string;
  FirstName: string;
  LastName: string;
  Position: 'Branch Manager' | 'Assistant Manager' | 'Teller' | 'Loan Officer';
  JobTitle?: string;
  Salary: number;
  HireDate: string;
  Phone: string;
}

export interface Loan {
  LoanID: number;
  CustomerID: number;
  BranchID: number;
  LoanType: 'Housing' | 'Marriage' | 'Home Repair' | 'Vehicle' | 'Personal';
  Amount: number;
  InterestRate: number;
  InstallmentAmount: number;
  TotalInstallments: number;
  RemainingInstallments: number;
  StartDate: string;
  EndDate?: string;
  Status: 'Active' | 'Settled' | 'Overdue';
}

export interface BankTransaction {
  TransactionID: number;
  FromAccountID: number | null;
  ToAccountID: number | null;
  TransactionType: 'Deposit' | 'Withdrawal' | 'Card Transfer' | 'Wire Transfer';
  Amount: number;
  TransactionDate: string;
  Description: string;
  Status: 'Success' | 'Failed' | 'Processing';
}

export interface QueryDefinition {
  id: number;
  title: string;
  category: 'Basic' | 'Join' | 'Aggregate' | 'Nested';
  sql: string;
  description: string;
}

export interface ERNode {
  id: string;
  label: string;
  type: 'entity' | 'attribute' | 'relationship';
  x: number;
  y: number;
  isKey?: boolean;
  cardinality?: string;
  participation?: 'total' | 'partial';
}

export interface EREdge {
  from: string;
  to: string;
  label?: string;
  participation?: 'total' | 'partial';
}
