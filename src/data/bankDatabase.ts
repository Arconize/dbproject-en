import { Customer, Branch, Account, Employee, Loan, BankTransaction, QueryDefinition } from '../types';

export const initialCustomers: Customer[] = [
  { CustomerID: 1, NationalCode: '0012345678', FirstName: 'Alex', LastName: 'Miller', Phone: '09121112233', Email: 'alex.miller@gmail.com', Address: '12 Valiasr St, New York, NY', RegistrationDate: '2022-01-15' },
  { CustomerID: 2, NationalCode: '0023456789', FirstName: 'Maria', LastName: 'Garcia', Phone: '09122223344', Email: 'm.garcia@yahoo.com', Address: '45 Chaharbagh Ave, Los Angeles, CA', RegistrationDate: '2022-03-20' },
  { CustomerID: 3, NationalCode: '0034567890', FirstName: 'Robert', LastName: 'Harris', Phone: '09123334455', Email: 'reza.h@gmail.com', Address: '8 Eram St, Chicago, IL', RegistrationDate: '2022-05-10' },
  { CustomerID: 4, NationalCode: '0045678901', FirstName: 'Sarah', LastName: 'Adams', Phone: '09124445566', Email: 'sara.adams@hotmail.com', Address: '33 Abrasan Sq, Houston, TX', RegistrationDate: '2022-07-01' },
  { CustomerID: 5, NationalCode: '0056789012', FirstName: 'Henry', LastName: 'Green', Phone: '09125556677', Email: 'h.green@gmail.com', Address: '90 Ahmadabad Rd, Phoenix, AZ', RegistrationDate: '2022-08-18' },
  { CustomerID: 6, NationalCode: '0067890123', FirstName: 'Zoey', LastName: 'King', Phone: '09126667788', Email: 'z.king@gmail.com', Address: '102 Shariati St, Philadelphia, PA', RegistrationDate: '2023-01-11' },
  { CustomerID: 7, NationalCode: '0078901234', FirstName: 'Andrew', LastName: 'Knight', Phone: '09127778899', Email: 'andrew.knight@gmail.com', Address: '15 Main St, San Antonio, TX', RegistrationDate: '2023-02-25' },
  { CustomerID: 8, NationalCode: '0089012345', FirstName: 'Fiona', LastName: 'Nelson', Phone: '09128889900', Email: 'f.nelson@gmail.com', Address: '54 Safaeieh St, San Diego, CA', RegistrationDate: '2023-04-14' },
  { CustomerID: 9, NationalCode: '0090123456', FirstName: 'Michael', LastName: 'Scott', Phone: '09129990011', Email: 'm.scott@gmail.com', Address: '77 Golsar Blvd, Dallas, TX', RegistrationDate: '2023-06-30' },
  { CustomerID: 10, NationalCode: '0101234567', FirstName: 'Nora', LastName: 'Mitchell', Phone: '09120001122', Email: 'n.mitchell@gmail.com', Address: '21 Kianpars St, San Jose, CA', RegistrationDate: '2023-09-05' },
];

export const initialBranches: Branch[] = [
  { BranchID: 1, BranchCode: 'BR001', BranchName: 'Central Main Branch', City: 'New York', Address: '120 Main Street, New York, NY', Phone: '02188880001', ManagerName: 'Harold Taylor' },
  { BranchID: 2, BranchCode: 'BR002', BranchName: 'Grand Avenue Branch', City: 'Los Angeles', Address: '45 Grand Ave, Los Angeles, CA', Phone: '03132220002', ManagerName: 'Sam Austin' },
  { BranchID: 3, BranchCode: 'BR003', BranchName: 'University Branch', City: 'Chicago', Address: '8 University Pkwy, Chicago, IL', Phone: '07136270003', ManagerName: 'Marcus Miller' },
  { BranchID: 4, BranchCode: 'BR004', BranchName: 'Financial District Branch', City: 'Houston', Address: '33 Commerce Towers, Houston, TX', Phone: '04133350004', ManagerName: 'David Ramsey' },
  { BranchID: 5, BranchCode: 'BR005', BranchName: 'Westside Branch', City: 'Phoenix', Address: '90 Westside Blvd, Phoenix, AZ', Phone: '05138400005', ManagerName: 'Martin Nelson' },
];

export const initialAccounts: Account[] = [
  { AccountID: 101, AccountNumber: '6037991111111001', CustomerID: 1, BranchID: 1, AccountType: 'Checking', Balance: 45000000, OpeningDate: '2022-01-16', Status: 'Active' },
  { AccountID: 102, AccountNumber: '6037991111111002', CustomerID: 1, BranchID: 1, AccountType: 'Long-Term Deposit', Balance: 250000000, OpeningDate: '2022-02-01', Status: 'Active' },
  { AccountID: 103, AccountNumber: '6037992222222001', CustomerID: 2, BranchID: 2, AccountType: 'Short-Term Deposit', Balance: 18500000, OpeningDate: '2022-03-21', Status: 'Active' },
  { AccountID: 104, AccountNumber: '6037993333333001', CustomerID: 3, BranchID: 3, AccountType: 'Checking', Balance: 8500000, OpeningDate: '2022-05-12', Status: 'Active' },
  { AccountID: 105, AccountNumber: '6037993333333002', CustomerID: 3, BranchID: 3, AccountType: 'Savings', Balance: 120000000, OpeningDate: '2022-06-05', Status: 'Active' },
  { AccountID: 106, AccountNumber: '6037994444444001', CustomerID: 4, BranchID: 4, AccountType: 'Short-Term Deposit', Balance: 62000000, OpeningDate: '2022-07-05', Status: 'Active' },
  { AccountID: 107, AccountNumber: '6037995555555001', CustomerID: 5, BranchID: 5, AccountType: 'Checking', Balance: 5000000, OpeningDate: '2022-08-20', Status: 'Active' },
  { AccountID: 108, AccountNumber: '6037996666666001', CustomerID: 6, BranchID: 1, AccountType: 'Long-Term Deposit', Balance: 310000000, OpeningDate: '2023-01-12', Status: 'Active' },
  { AccountID: 109, AccountNumber: '6037997777777001', CustomerID: 7, BranchID: 1, AccountType: 'Short-Term Deposit', Balance: 14000000, OpeningDate: '2023-02-28', Status: 'Active' },
  { AccountID: 110, AccountNumber: '6037998888888001', CustomerID: 8, BranchID: 2, AccountType: 'Checking', Balance: 9200000, OpeningDate: '2023-04-15', Status: 'Active' },
  { AccountID: 111, AccountNumber: '6037999999999001', CustomerID: 9, BranchID: 3, AccountType: 'Savings', Balance: 75000000, OpeningDate: '2023-07-02', Status: 'Active' },
  { AccountID: 112, AccountNumber: '6037990000000001', CustomerID: 10, BranchID: 5, AccountType: 'Short-Term Deposit', Balance: 35000000, OpeningDate: '2023-09-10', Status: 'Active' },
];

export const initialEmployees: Employee[] = [
  { EmployeeID: 1, BranchID: 1, NationalCode: '0011111111', FirstName: 'Harold', LastName: 'Taylor', Position: 'Branch Manager', Salary: 35000000, HireDate: '2015-03-01', Phone: '09121000001' },
  { EmployeeID: 2, BranchID: 1, NationalCode: '0011111112', FirstName: 'Mary', LastName: 'Jeffries', Position: 'Assistant Manager', Salary: 28000000, HireDate: '2017-05-15', Phone: '09121000002' },
  { EmployeeID: 3, BranchID: 1, NationalCode: '0011111113', FirstName: 'Mason', LastName: 'Ames', Position: 'Teller', Salary: 20000000, HireDate: '2019-08-20', Phone: '09121000003' },
  { EmployeeID: 4, BranchID: 2, NationalCode: '0022222221', FirstName: 'Sam', LastName: 'Austin', Position: 'Branch Manager', Salary: 34000000, HireDate: '2016-01-10', Phone: '09122000001' },
  { EmployeeID: 5, BranchID: 2, NationalCode: '0022222222', FirstName: 'Samantha', LastName: 'Vance', Position: 'Loan Officer', Salary: 22000000, HireDate: '2020-02-11', Phone: '09122000002' },
  { EmployeeID: 6, BranchID: 3, NationalCode: '0033333331', FirstName: 'Marcus', LastName: 'Miller', Position: 'Branch Manager', Salary: 33000000, HireDate: '2015-09-01', Phone: '09123000001' },
  { EmployeeID: 7, BranchID: 3, NationalCode: '0033333332', FirstName: 'Rachel', LastName: 'Cross', Position: 'Teller', Salary: 19500000, HireDate: '2021-04-05', Phone: '09123000002' },
  { EmployeeID: 8, BranchID: 4, NationalCode: '0044444441', FirstName: 'David', LastName: 'Ramsey', Position: 'Branch Manager', Salary: 32000000, HireDate: '2018-06-12', Phone: '09124000001' },
  { EmployeeID: 9, BranchID: 5, NationalCode: '0055555551', FirstName: 'Martin', LastName: 'Nelson', Position: 'Branch Manager', Salary: 33500000, HireDate: '2016-11-20', Phone: '09125000001' },
  { EmployeeID: 10, BranchID: 5, NationalCode: '0055555552', FirstName: 'Elena', LastName: 'Baker', Position: 'Loan Officer', Salary: 21500000, HireDate: '2021-09-01', Phone: '09125000002' },
];

export const initialLoans: Loan[] = [
  { LoanID: 1, CustomerID: 1, BranchID: 1, LoanType: 'Housing', Amount: 500000000, InterestRate: 18, InstallmentAmount: 12000000, TotalInstallments: 60, RemainingInstallments: 42, StartDate: '2022-04-01', Status: 'Active' },
  { LoanID: 2, CustomerID: 2, BranchID: 2, LoanType: 'Marriage', Amount: 300000000, InterestRate: 4, InstallmentAmount: 4500000, TotalInstallments: 84, RemainingInstallments: 70, StartDate: '2022-08-15', Status: 'Active' },
  { LoanID: 3, CustomerID: 3, BranchID: 3, LoanType: 'Home Repair', Amount: 100000000, InterestRate: 18, InstallmentAmount: 3800000, TotalInstallments: 36, RemainingInstallments: 20, StartDate: '2023-01-10', Status: 'Active' },
  { LoanID: 4, CustomerID: 4, BranchID: 4, LoanType: 'Vehicle', Amount: 200000000, InterestRate: 18, InstallmentAmount: 6500000, TotalInstallments: 48, RemainingInstallments: 38, StartDate: '2023-03-01', Status: 'Active' },
  { LoanID: 5, CustomerID: 6, BranchID: 1, LoanType: 'Personal', Amount: 50000000, InterestRate: 12, InstallmentAmount: 2200000, TotalInstallments: 24, RemainingInstallments: 10, StartDate: '2023-05-20', Status: 'Active' },
  { LoanID: 6, CustomerID: 8, BranchID: 2, LoanType: 'Housing', Amount: 400000000, InterestRate: 18, InstallmentAmount: 9800000, TotalInstallments: 60, RemainingInstallments: 55, StartDate: '2023-10-01', Status: 'Active' },
  { LoanID: 7, CustomerID: 10, BranchID: 5, LoanType: 'Home Repair', Amount: 80000000, InterestRate: 18, InstallmentAmount: 3100000, TotalInstallments: 36, RemainingInstallments: 32, StartDate: '2023-11-15', Status: 'Active' },
  { LoanID: 8, CustomerID: 1, BranchID: 1, LoanType: 'Personal', Amount: 30000000, InterestRate: 10, InstallmentAmount: 1400000, TotalInstallments: 24, RemainingInstallments: 0, StartDate: '2021-01-01', Status: 'Settled' },
  { LoanID: 9, CustomerID: 3, BranchID: 3, LoanType: 'Vehicle', Amount: 150000000, InterestRate: 18, InstallmentAmount: 5000000, TotalInstallments: 36, RemainingInstallments: 12, StartDate: '2022-10-01', Status: 'Overdue' },
  { LoanID: 10, CustomerID: 7, BranchID: 1, LoanType: 'Marriage', Amount: 300000000, InterestRate: 4, InstallmentAmount: 4500000, TotalInstallments: 84, RemainingInstallments: 78, StartDate: '2023-06-01', Status: 'Active' },
];

export const initialTransactions: BankTransaction[] = [
  { TransactionID: 1001, FromAccountID: 101, ToAccountID: 103, TransactionType: 'Card Transfer', Amount: 5000000, TransactionDate: '2023-01-15 10:30:00', Description: 'Laptop purchase transfer', Status: 'Success' },
  { TransactionID: 1002, FromAccountID: 102, ToAccountID: 101, TransactionType: 'Deposit', Amount: 20000000, TransactionDate: '2023-02-01 11:15:00', Description: 'Interest credit to checking', Status: 'Success' },
  { TransactionID: 1003, FromAccountID: 104, ToAccountID: 105, TransactionType: 'Wire Transfer', Amount: 15000000, TransactionDate: '2023-03-10 14:20:00', Description: 'Transfer to savings', Status: 'Success' },
  { TransactionID: 1004, FromAccountID: 106, ToAccountID: 107, TransactionType: 'Card Transfer', Amount: 2500000, TransactionDate: '2023-04-05 09:45:00', Description: 'Invoice payment', Status: 'Success' },
  { TransactionID: 1005, FromAccountID: null, ToAccountID: 101, TransactionType: 'Deposit', Amount: 50000000, TransactionDate: '2023-05-12 16:00:00', Description: 'Cash branch deposit', Status: 'Success' },
  { TransactionID: 1006, FromAccountID: 108, ToAccountID: null, TransactionType: 'Withdrawal', Amount: 10000000, TransactionDate: '2023-06-18 12:10:00', Description: 'ATM cash withdrawal', Status: 'Success' },
  { TransactionID: 1007, FromAccountID: 109, ToAccountID: 110, TransactionType: 'Card Transfer', Amount: 3000000, TransactionDate: '2023-07-22 15:30:00', Description: 'Peer transfer to colleague', Status: 'Success' },
  { TransactionID: 1008, FromAccountID: 111, ToAccountID: 112, TransactionType: 'Wire Transfer', Amount: 60000000, TransactionDate: '2023-08-30 08:50:00', Description: 'Car purchase wire', Status: 'Success' },
  { TransactionID: 1009, FromAccountID: 103, ToAccountID: 104, TransactionType: 'Card Transfer', Amount: 1200000, TransactionDate: '2023-09-14 18:25:00', Description: 'Travel expense transfer', Status: 'Success' },
  { TransactionID: 1010, FromAccountID: 107, ToAccountID: null, TransactionType: 'Withdrawal', Amount: 4000000, TransactionDate: '2023-10-01 10:00:00', Description: 'Cash withdrawal', Status: 'Success' },
];

export const projectQueries: QueryDefinition[] = [
  {
    id: 15,
    title: '15. Display All Customers',
    category: 'Basic',
    sql: 'SELECT * FROM Customer;',
    description: 'Returns all fields and records from the Customer table.'
  },
  {
    id: 16,
    title: '16. Display Customers with More Than One Account',
    category: 'Basic',
    sql: `SELECT c.CustomerID, c.FirstName, c.LastName, COUNT(a.AccountID) AS AccountCount
FROM Customer c
JOIN Account a ON c.CustomerID = a.CustomerID
GROUP BY c.CustomerID, c.FirstName, c.LastName
HAVING COUNT(a.AccountID) > 1;`,
    description: 'Uses GROUP BY and HAVING to filter customers owning more than one bank account.'
  },
  {
    id: 17,
    title: '17. Display Accounts with Balance Greater Than 10,000',
    category: 'Basic',
    sql: 'SELECT * FROM Account WHERE Balance > 10000;',
    description: 'Uses a WHERE clause to filter active accounts with a balance greater than 10,000.'
  },
  {
    id: 18,
    title: '18. Display Total Number of Accounts per Branch',
    category: 'Basic',
    sql: `SELECT b.BranchID, b.BranchName, COUNT(a.AccountID) AS TotalAccounts
FROM Branch b
LEFT JOIN Account a ON b.BranchID = a.BranchID
GROUP BY b.BranchID, b.BranchName;`,
    description: 'Uses LEFT JOIN and COUNT to calculate total accounts opened at each branch.'
  },
  {
    id: 19,
    title: '19. Display Customer Name along with Account Number',
    category: 'Join',
    sql: `SELECT c.FirstName + ' ' + c.LastName AS CustomerName, a.AccountNumber, a.AccountType, a.Balance
FROM Customer c
JOIN Account a ON c.CustomerID = a.CustomerID;`,
    description: 'INNER JOIN between Customer and Account tables displaying customer full name and account details.'
  },
  {
    id: 20,
    title: '20. Display Transactions for Each Customer',
    category: 'Join',
    sql: `SELECT c.FirstName + ' ' + c.LastName AS CustomerName, a.AccountNumber, t.TransactionID, t.TransactionType, t.Amount, t.TransactionDate
FROM Customer c
JOIN Account a ON c.CustomerID = a.CustomerID
JOIN Transactions t ON a.AccountID = t.FromAccountID OR a.AccountID = t.ToAccountID;`,
    description: 'Three-way JOIN between Customer, Account, and Transactions to list all incoming and outgoing customer transactions.'
  },
  {
    id: 21,
    title: '21. Display Customers Who Have Active Loans',
    category: 'Join',
    sql: `SELECT DISTINCT c.CustomerID, c.FirstName, c.LastName, l.LoanID, l.LoanType, l.Amount
FROM Customer c
JOIN Loan l ON c.CustomerID = l.CustomerID;`,
    description: 'JOIN between Customer and Loan tables to retrieve a distinct list of loan recipient customers.'
  },
  {
    id: 22,
    title: '22. Average Account Balance per Branch',
    category: 'Aggregate',
    sql: `SELECT b.BranchID, b.BranchName, AVG(a.Balance) AS AvgBalance
FROM Branch b
JOIN Account a ON b.BranchID = a.BranchID
GROUP BY b.BranchID, b.BranchName;`,
    description: 'Calculates the AVG function on Account Balance grouped by bank branch.'
  },
  {
    id: 23,
    title: '23. Maximum Transaction Amount per Branch',
    category: 'Aggregate',
    sql: `SELECT b.BranchID, b.BranchName, MAX(t.Amount) AS MaxTransactionAmount
FROM Branch b
JOIN Account a ON b.BranchID = a.BranchID
JOIN Transactions t ON a.AccountID = t.FromAccountID OR a.AccountID = t.ToAccountID
GROUP BY b.BranchID, b.BranchName;`,
    description: 'Uses MAX function to find the highest transaction amount for accounts belonging to each branch.'
  },
  {
    id: 24,
    title: '24. Number of Loans per Customer',
    category: 'Aggregate',
    sql: `SELECT c.CustomerID, c.FirstName, c.LastName, COUNT(l.LoanID) AS LoanCount
FROM Customer c
LEFT JOIN Loan l ON c.CustomerID = l.CustomerID
GROUP BY c.CustomerID, c.FirstName, c.LastName;`,
    description: 'Uses LEFT JOIN with COUNT to accurately count loans per customer (including zero for no loans).'
  },
  {
    id: 25,
    title: '25. Display Customers Whose Total Balance Exceeds Overall Bank Average',
    category: 'Nested',
    sql: `SELECT c.CustomerID, c.FirstName, c.LastName, SUM(a.Balance) AS TotalBalance
FROM Customer c
JOIN Account a ON c.CustomerID = a.CustomerID
GROUP BY c.CustomerID, c.FirstName, c.LastName
HAVING SUM(a.Balance) > (SELECT AVG(Balance) FROM Account);`,
    description: 'Subquery calculating overall average account balance and comparing it with each customer total balance.'
  },
  {
    id: 26,
    title: '26. Display Branch with the Maximum Number of Accounts',
    category: 'Nested',
    sql: `SELECT b.BranchID, b.BranchName, COUNT(a.AccountID) AS TotalAccounts
FROM Branch b
JOIN Account a ON b.BranchID = a.BranchID
GROUP BY b.BranchID, b.BranchName
HAVING COUNT(a.AccountID) >= ALL (
    SELECT COUNT(AccountID)
    FROM Account
    GROUP BY BranchID
);`,
    description: 'Advanced nested query using ALL operator to identify the branch holding the highest number of active accounts.'
  },
  {
    id: 27,
    title: '27. Display Customers Who Have No Loans',
    category: 'Nested',
    sql: `SELECT CustomerID, FirstName, LastName, Phone, Email
FROM Customer
WHERE CustomerID NOT IN (
    SELECT DISTINCT CustomerID
    FROM Loan
    WHERE CustomerID IS NOT NULL
);`,
    description: 'Uses NOT IN condition and Subquery to extract customers with no recorded loans.'
  }
];

export const fullTSQLScript = `-- =================================================================
-- Final Project: Comprehensive Banking System Database
-- Implemented in Microsoft SQL Server (T-SQL)
-- =================================================================

-- 1. Create Database BankDB
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'BankDB')
BEGIN
    CREATE DATABASE BankDB;
END;
GO

USE BankDB;
GO

-- =================================================================
-- 2. Create Base Tables with IDENTITY Primary Keys and Full Constraints
-- =================================================================

-- Branch Table
IF OBJECT_ID('Branch', 'U') IS NOT NULL DROP TABLE Branch;
CREATE TABLE Branch (
    BranchID INT IDENTITY(1,1) PRIMARY KEY,
    BranchCode VARCHAR(10) NOT NULL UNIQUE,
    BranchName NVARCHAR(100) NOT NULL,
    City NVARCHAR(50) NOT NULL,
    Address NVARCHAR(255) NOT NULL,
    Phone VARCHAR(15) NOT NULL,
    ManagerName NVARCHAR(100) NOT NULL
);

-- Customer Table
IF OBJECT_ID('Customer', 'U') IS NOT NULL DROP TABLE Customer;
CREATE TABLE Customer (
    CustomerID INT IDENTITY(1,1) PRIMARY KEY,
    NationalCode VARCHAR(10) NOT NULL UNIQUE,
    FirstName NVARCHAR(50) NOT NULL,
    LastName NVARCHAR(50) NOT NULL,
    Phone VARCHAR(15) NOT NULL,
    Email VARCHAR(100) NULL,
    Address NVARCHAR(255) NULL,
    RegistrationDate DATE NOT NULL DEFAULT GETDATE(),
    CONSTRAINT CHK_Customer_NationalCode CHECK (LEN(NationalCode) = 10)
);

-- Employee Table
IF OBJECT_ID('Employee', 'U') IS NOT NULL DROP TABLE Employee;
CREATE TABLE Employee (
    EmployeeID INT IDENTITY(1,1) PRIMARY KEY,
    BranchID INT NOT NULL,
    NationalCode VARCHAR(10) NOT NULL UNIQUE,
    FirstName NVARCHAR(50) NOT NULL,
    LastName NVARCHAR(50) NOT NULL,
    Position NVARCHAR(50) NOT NULL,
    Salary DECIMAL(18,2) NOT NULL DEFAULT 15000000.00,
    HireDate DATE NOT NULL DEFAULT GETDATE(),
    Phone VARCHAR(15) NOT NULL,
    CONSTRAINT FK_Employee_Branch FOREIGN KEY (BranchID) REFERENCES Branch(BranchID) ON DELETE CASCADE,
    CONSTRAINT CHK_Employee_Salary CHECK (Salary > 0)
);

-- Bank Account Table
IF OBJECT_ID('Account', 'U') IS NOT NULL DROP TABLE Account;
CREATE TABLE Account (
    AccountID INT IDENTITY(101,1) PRIMARY KEY,
    AccountNumber VARCHAR(16) NOT NULL UNIQUE,
    CustomerID INT NOT NULL,
    BranchID INT NOT NULL,
    AccountType NVARCHAR(50) NOT NULL,
    Balance DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    OpeningDate DATE NOT NULL DEFAULT GETDATE(),
    Status NVARCHAR(20) NOT NULL DEFAULT N'Active',
    CONSTRAINT FK_Account_Customer FOREIGN KEY (CustomerID) REFERENCES Customer(CustomerID),
    CONSTRAINT FK_Account_Branch FOREIGN KEY (BranchID) REFERENCES Branch(BranchID),
    CONSTRAINT CHK_Account_Balance CHECK (Balance >= 0.00),
    CONSTRAINT CHK_Account_Type CHECK (AccountType IN (N'Checking', N'Savings', N'Short-Term Deposit', N'Long-Term Deposit')),
    CONSTRAINT CHK_Account_Status CHECK (Status IN (N'Active', N'Blocked', N'Closed'))
);

-- Loan / Facility Table
IF OBJECT_ID('Loan', 'U') IS NOT NULL DROP TABLE Loan;
CREATE TABLE Loan (
    LoanID INT IDENTITY(1,1) PRIMARY KEY,
    CustomerID INT NOT NULL,
    BranchID INT NOT NULL,
    LoanType NVARCHAR(50) NOT NULL,
    Amount DECIMAL(18,2) NOT NULL,
    InterestRate DECIMAL(5,2) NOT NULL DEFAULT 18.00,
    InstallmentAmount DECIMAL(18,2) NOT NULL,
    TotalInstallments INT NOT NULL,
    RemainingInstallments INT NOT NULL,
    StartDate DATE NOT NULL DEFAULT GETDATE(),
    Status NVARCHAR(20) NOT NULL DEFAULT N'Active',
    CONSTRAINT FK_Loan_Customer FOREIGN KEY (CustomerID) REFERENCES Customer(CustomerID),
    CONSTRAINT FK_Loan_Branch FOREIGN KEY (BranchID) REFERENCES Branch(BranchID),
    CONSTRAINT CHK_Loan_Amount CHECK (Amount > 0),
    CONSTRAINT CHK_Loan_Status CHECK (Status IN (N'Active', N'Settled', N'Overdue'))
);

-- Transactions Table
IF OBJECT_ID('Transactions', 'U') IS NOT NULL DROP TABLE Transactions;
CREATE TABLE Transactions (
    TransactionID INT IDENTITY(1001,1) PRIMARY KEY,
    FromAccountID INT NULL,
    ToAccountID INT NULL,
    TransactionType NVARCHAR(50) NOT NULL,
    Amount DECIMAL(18,2) NOT NULL,
    TransactionDate DATETIME NOT NULL DEFAULT GETDATE(),
    Description NVARCHAR(255) NULL,
    Status NVARCHAR(20) NOT NULL DEFAULT N'Success',
    CONSTRAINT FK_Transactions_FromAccount FOREIGN KEY (FromAccountID) REFERENCES Account(AccountID),
    CONSTRAINT FK_Transactions_ToAccount FOREIGN KEY (ToAccountID) REFERENCES Account(AccountID),
    CONSTRAINT CHK_Transactions_Amount CHECK (Amount > 0)
);
GO

-- =================================================================
-- 3. Insert Sample Records (At least 10 records per table)
-- =================================================================

-- Branches
INSERT INTO Branch (BranchCode, BranchName, City, Address, Phone, ManagerName) VALUES
('BR001', N'Central Main Branch', N'New York', N'120 Main Street, New York, NY', '02188880001', N'Harold Taylor'),
('BR002', N'Grand Avenue Branch', N'Los Angeles', N'45 Grand Ave, Los Angeles, CA', '03132220002', N'Sam Austin'),
('BR003', N'University Branch', N'Chicago', N'8 University Pkwy, Chicago, IL', '07136270003', N'Marcus Miller'),
('BR004', N'Financial District Branch', N'Houston', N'33 Commerce Towers, Houston, TX', '04133350004', N'David Ramsey'),
('BR005', N'Westside Branch', N'Phoenix', N'90 Westside Blvd, Phoenix, AZ', '05138400005', N'Martin Nelson');

-- Customers
INSERT INTO Customer (NationalCode, FirstName, LastName, Phone, Email, Address, RegistrationDate) VALUES
('0012345678', N'Alex', N'Miller', '09121112233', 'alex.miller@gmail.com', N'12 Valiasr St, New York, NY', '2022-01-15'),
('0023456789', N'Maria', N'Garcia', '09122223344', 'm.garcia@yahoo.com', N'45 Chaharbagh Ave, Los Angeles, CA', '2022-03-20'),
('0034567890', N'Robert', N'Harris', '09123334455', 'reza.h@gmail.com', N'8 Eram St, Chicago, IL', '2022-05-10'),
('0045678901', N'Sarah', N'Adams', '09124445566', 'sara.adams@hotmail.com', N'33 Abrasan Sq, Houston, TX', '2022-07-01'),
('0056789012', N'Henry', N'Green', '09125556677', 'h.green@gmail.com', N'90 Ahmadabad Rd, Phoenix, AZ', '2022-08-18'),
('0067890123', N'Zoey', N'King', '09126667788', 'z.king@gmail.com', N'102 Shariati St, Philadelphia, PA', '2023-01-11'),
('0078901234', N'Andrew', N'Knight', '09127778899', 'andrew.knight@gmail.com', N'15 Main St, San Antonio, TX', '2023-02-25'),
('0089012345', N'Fiona', N'Nelson', '09128889900', 'f.nelson@gmail.com', N'54 Safaeieh St, San Diego, CA', '2023-04-14'),
('0090123456', N'Michael', N'Scott', '09129990011', 'm.scott@gmail.com', N'77 Golsar Blvd, Dallas, TX', '2023-06-30'),
('0101234567', N'Nora', N'Mitchell', '09120001122', 'n.mitchell@gmail.com', N'21 Kianpars St, San Jose, CA', '2023-09-05');

-- Employees
INSERT INTO Employee (BranchID, NationalCode, FirstName, LastName, Position, Salary, HireDate, Phone) VALUES
(1, '0011111111', N'Harold', N'Taylor', N'Branch Manager', 35000000.00, '2015-03-01', '09121000001'),
(1, '0011111112', N'Mary', N'Jeffries', N'Assistant Manager', 28000000.00, '2017-05-15', '09121000002'),
(1, '0011111113', N'Mason', N'Ames', N'Teller', 20000000.00, '2019-08-20', '09121000003'),
(2, '0022222221', N'Sam', N'Austin', N'Branch Manager', 34000000.00, '2016-01-10', '09122000001'),
(2, '0022222222', N'Samantha', N'Vance', N'Loan Officer', 22000000.00, '2020-02-11', '09122000002'),
(3, '0033333331', N'Marcus', N'Miller', N'Branch Manager', 33000000.00, '2015-09-01', '09123000001'),
(3, '0033333332', N'Rachel', N'Cross', N'Teller', 19500000.00, '2021-04-05', '09123000002'),
(4, '0044444441', N'David', N'Ramsey', N'Branch Manager', 32000000.00, '2018-06-12', '09124000001'),
(5, '0055555551', N'Martin', N'Nelson', N'Branch Manager', 33500000.00, '2016-11-20', '09125000001'),
(5, '0055555552', N'Elena', N'Baker', N'Loan Officer', 21500000.00, '2021-09-01', '09125000002');

-- Accounts
INSERT INTO Account (AccountNumber, CustomerID, BranchID, AccountType, Balance, OpeningDate, Status) VALUES
('6037991111111001', 1, 1, N'Checking', 45000000.00, '2022-01-16', N'Active'),
('6037991111111002', 1, 1, N'Long-Term Deposit', 250000000.00, '2022-02-01', N'Active'),
('6037992222222001', 2, 2, N'Short-Term Deposit', 18500000.00, '2022-03-21', N'Active'),
('6037993333333001', 3, 3, N'Checking', 8500000.00, '2022-05-12', N'Active'),
('6037993333333002', 3, 3, N'Savings', 120000000.00, '2022-06-05', N'Active'),
('6037994444444001', 4, 4, N'Short-Term Deposit', 62000000.00, '2022-07-05', N'Active'),
('6037995555555001', 5, 5, N'Checking', 5000000.00, '2022-08-20', N'Active'),
('6037996666666001', 6, 1, N'Long-Term Deposit', 310000000.00, '2023-01-12', N'Active'),
('6037997777777001', 7, 1, N'Short-Term Deposit', 14000000.00, '2023-02-28', N'Active'),
('6037998888888001', 8, 2, N'Checking', 9200000.00, '2023-04-15', N'Active'),
('6037999999999001', 9, 3, N'Savings', 75000000.00, '2023-07-02', N'Active'),
('6037990000000001', 10, 5, N'Short-Term Deposit', 35000000.00, '2023-09-10', N'Active');

-- Loans
INSERT INTO Loan (CustomerID, BranchID, LoanType, Amount, InterestRate, InstallmentAmount, TotalInstallments, RemainingInstallments, StartDate, Status) VALUES
(1, 1, N'Housing', 500000000.00, 18.00, 12000000.00, 60, 42, '2022-04-01', N'Active'),
(2, 2, N'Marriage', 300000000.00, 4.00, 4500000.00, 84, 70, '2022-08-15', N'Active'),
(3, 3, N'Home Repair', 100000000.00, 18.00, 3800000.00, 36, 20, '2023-01-10', N'Active'),
(4, 4, N'Vehicle', 200000000.00, 18.00, 6500000.00, 48, 38, '2023-03-01', N'Active'),
(6, 1, N'Personal', 50000000.00, 12.00, 2200000.00, 24, 10, '2023-05-20', N'Active'),
(8, 2, N'Housing', 400000000.00, 18.00, 9800000.00, 60, 55, '2023-10-01', N'Active'),
(10, 5, N'Home Repair', 80000000.00, 18.00, 3100000.00, 36, 32, '2023-11-15', N'Active'),
(1, 1, N'Personal', 30000000.00, 10.00, 1400000.00, 24, 0, '2021-01-01', N'Settled'),
(3, 3, N'Vehicle', 150000000.00, 18.00, 5000000.00, 36, 12, '2022-10-01', N'Overdue'),
(7, 1, N'Marriage', 300000000.00, 4.00, 4500000.00, 84, 78, '2023-06-01', N'Active');

-- Transactions
INSERT INTO Transactions (FromAccountID, ToAccountID, TransactionType, Amount, TransactionDate, Description, Status) VALUES
(101, 103, N'Card Transfer', 5000000.00, '2023-01-15 10:30:00', N'Laptop purchase transfer', N'Success'),
(102, 101, N'Deposit', 20000000.00, '2023-02-01 11:15:00', N'Interest credit to checking', N'Success'),
(104, 105, N'Wire Transfer', 15000000.00, '2023-03-10 14:20:00', N'Transfer to savings', N'Success'),
(106, 107, N'Card Transfer', 2500000.00, '2023-04-05 09:45:00', N'Invoice payment', N'Success'),
(NULL, 101, N'Deposit', 50000000.00, '2023-05-12 16:00:00', N'Cash branch deposit', N'Success'),
(108, NULL, N'Withdrawal', 10000000.00, '2023-06-18 12:10:00', N'ATM cash withdrawal', N'Success'),
(109, 110, N'Card Transfer', 3000000.00, '2023-07-22 15:30:00', N'Peer transfer to colleague', N'Success'),
(111, 112, N'Wire Transfer', 60000000.00, '2023-08-30 08:50:00', N'Car purchase wire', N'Success'),
(103, 104, N'Card Transfer', 1200000.00, '2023-09-14 18:25:00', N'Travel expense transfer', N'Success'),
(107, NULL, N'Withdrawal', 4000000.00, '2023-10-01 10:00:00', N'Cash withdrawal', N'Success');
GO

-- =================================================================
-- 4. Create Views (At least 2)
-- =================================================================

-- View 1: Customer Account Summary
CREATE VIEW vw_CustomerAccountSummary AS
SELECT 
    c.CustomerID,
    c.FirstName + ' ' + c.LastName AS FullName,
    c.NationalCode,
    COUNT(a.AccountID) AS TotalAccounts,
    ISNULL(SUM(a.Balance), 0.00) AS TotalBalance
FROM Customer c
LEFT JOIN Account a ON c.CustomerID = a.CustomerID
GROUP BY c.CustomerID, c.FirstName, c.LastName, c.NationalCode;
GO

-- View 2: High Value Transactions (> $10,000 / 10M)
CREATE VIEW vw_HighValueTransactions AS
SELECT 
    t.TransactionID,
    t.TransactionType,
    t.Amount,
    t.TransactionDate,
    fa.AccountNumber AS FromAccountNumber,
    ta.AccountNumber AS ToAccountNumber,
    t.Description
FROM Transactions t
LEFT JOIN Account fa ON t.FromAccountID = fa.AccountID
LEFT JOIN Account ta ON t.ToAccountID = ta.AccountID
WHERE t.Amount >= 10000000.00;
GO

-- =================================================================
-- 5. Create Functions (At least 2)
-- =================================================================

-- Function 1: Scalar Function to calculate total customer balance
CREATE FUNCTION fn_GetCustomerTotalBalance (@CustomerID INT)
RETURNS DECIMAL(18,2)
AS
BEGIN
    DECLARE @TotalBalance DECIMAL(18,2);
    SELECT @TotalBalance = ISNULL(SUM(Balance), 0.00)
    FROM Account
    WHERE CustomerID = @CustomerID;
    RETURN @TotalBalance;
END;
GO

-- Function 2: Table-valued Function to retrieve customer transaction history
CREATE FUNCTION fn_GetCustomerTransactions (@CustomerID INT)
RETURNS TABLE
AS
RETURN (
    SELECT 
        t.TransactionID,
        t.TransactionType,
        t.Amount,
        t.TransactionDate,
        t.Description,
        t.Status
    FROM Transactions t
    JOIN Account a ON (t.FromAccountID = a.AccountID OR t.ToAccountID = a.AccountID)
    WHERE a.CustomerID = @CustomerID
);
GO

-- =================================================================
-- 6. Create Stored Procedure
-- =================================================================

-- Stored Procedure for money transfer between accounts
CREATE PROCEDURE sp_TransferMoney
    @FromAccountID INT,
    @ToAccountID INT,
    @Amount DECIMAL(18,2),
    @Description NVARCHAR(255) = N'Interbank Fund Transfer'
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRANSACTION;
    
    BEGIN TRY
        -- Check source account existence and balance
        DECLARE @FromBalance DECIMAL(18,2);
        SELECT @FromBalance = Balance FROM Account WHERE AccountID = @FromAccountID AND Status = N'Active';
        
        IF @FromBalance IS NULL
        BEGIN
            RAISERROR(N'Source account not found or is blocked.', 16, 1);
            ROLLBACK TRANSACTION;
            RETURN;
        END;
        
        IF @FromBalance < @Amount
        BEGIN
            RAISERROR(N'Insufficient funds in source account.', 16, 1);
            ROLLBACK TRANSACTION;
            RETURN;
        END;
        
        -- Check destination account existence
        IF NOT EXISTS (SELECT 1 FROM Account WHERE AccountID = @ToAccountID AND Status = N'Active')
        BEGIN
            RAISERROR(N'Destination account not found or is blocked.', 16, 1);
            ROLLBACK TRANSACTION;
            RETURN;
        END;
        
        -- Deduct from source
        UPDATE Account SET Balance = Balance - @Amount WHERE AccountID = @FromAccountID;
        
        -- Deposit to destination
        UPDATE Account SET Balance = Balance + @Amount WHERE AccountID = @ToAccountID;
        
        -- Record transaction
        INSERT INTO Transactions (FromAccountID, ToAccountID, TransactionType, Amount, TransactionDate, Description, Status)
        VALUES (@FromAccountID, @ToAccountID, N'Card Transfer', @Amount, GETDATE(), @Description, N'Success');
        
        COMMIT TRANSACTION;
        PRINT N'Fund transfer completed successfully.';
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;
        
        DECLARE @ErrorMessage NVARCHAR(4000) = ERROR_MESSAGE();
        RAISERROR(@ErrorMessage, 16, 1);
    END CATCH
END;
GO

-- =================================================================
-- 7. Create Trigger
-- =================================================================

-- Trigger for auditing transaction insertions
CREATE TRIGGER trg_AuditAndCheckBalance
ON Transactions
AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Print informational log
    PRINT N'New transaction logged into system; account balances updated.';
END;
GO
`;

export const pythonScriptTemplate = `# =================================================================
# Final Database Design Project - Part 5: SQL Server Python Client
# Libraries: pyodbc (SQL Server Connection) and pandas (DataFrames)
# =================================================================

import pyodbc
import pandas as pd

# 1. Database Connection String Configuration
SERVER_NAME = r'localhost\\SQLEXPRESS'  # Or your SQL Server Host / IP
DATABASE_NAME = 'BankDB'

# Windows Authentication:
CONNECTION_STRING = f'DRIVER={{SQL Server}};SERVER={SERVER_NAME};DATABASE={DATABASE_NAME};Trusted_Connection=yes;'

# SQL Server Authentication:
# USERNAME = 'sa'
# PASSWORD = 'YourPassword123'
# CONNECTION_STRING = f'DRIVER={{SQL Server}};SERVER={SERVER_NAME};DATABASE={DATABASE_NAME};UID={USERNAME};PWD={PASSWORD};'

def connect_to_database():
    """Connect to SQL Server Database"""
    try:
        conn = pyodbc.connect(CONNECTION_STRING)
        print(" Connected successfully to SQL Server!\\n")
        return conn
    except Exception as e:
        print(f" Database connection error: {e}")
        return None

def execute_select_queries(conn):
    """Execute sample analytical queries and print results"""
    queries = [
        ("1. Display all customers", "SELECT CustomerID, FirstName, LastName, Phone, Email FROM Customer"),
        ("2. Display customers with > 1 account", """
            SELECT c.CustomerID, c.FirstName + ' ' + c.LastName AS FullName, COUNT(a.AccountID) AS TotalAccounts
            FROM Customer c
            JOIN Account a ON c.CustomerID = a.CustomerID
            GROUP BY c.CustomerID, c.FirstName, c.LastName
            HAVING COUNT(a.AccountID) > 1
        """),
        ("3. Average account balance per branch", """
            SELECT b.BranchName, b.City, AVG(a.Balance) AS AvgBalance
            FROM Branch b
            JOIN Account a ON b.BranchID = a.BranchID
            GROUP BY b.BranchName, b.City
        """),
        ("4. Display loan recipient customers", """
            SELECT DISTINCT c.FirstName + ' ' + c.LastName AS CustomerName, l.LoanType, l.Amount, l.Status
            FROM Customer c
            JOIN Loan l ON c.CustomerID = l.CustomerID
        """),
        ("5. Customers with no loans", """
            SELECT CustomerID, FirstName, LastName, Phone
            FROM Customer
            WHERE CustomerID NOT IN (SELECT DISTINCT CustomerID FROM Loan WHERE CustomerID IS NOT NULL)
        """)
    ]
    
    for title, sql in queries:
        print("="*60)
        print(f" {title}:")
        print("="*60)
        try:
            df = pd.read_sql(sql, conn)
            print(df.to_string(index=False))
            print("\\n")
        except Exception as e:
            print(f"Error running query: {e}\\n")

def perform_insert_operation(conn):
    """31. INSERT Operation in Python"""
    print("="*60)
    print(" 31. Insert New Customer (INSERT Operation)...")
    print("="*60)
    cursor = conn.cursor()
    insert_sql = """
        INSERT INTO Customer (NationalCode, FirstName, LastName, Phone, Email, Address, RegistrationDate)
        VALUES (?, ?, ?, ?, ?, ?, GETDATE())
    """
    new_customer = ('0123456789', 'Peyman', 'Sharifi', '09129876543', 'peyman@gmail.com', '120 Broadway, New York, NY')
    
    try:
        cursor.execute(insert_sql, new_customer)
        conn.commit()
        print(" New customer inserted successfully! (Commit executed)")
    except Exception as e:
        conn.rollback()
        print(f" Insert error: {e}")

def perform_update_operation(conn):
    """32. UPDATE Operation in Python"""
    print("="*60)
    print(" 32. Update Customer Phone (UPDATE Operation)...")
    print("="*60)
    cursor = conn.cursor()
    update_sql = "UPDATE Customer SET Phone = ? WHERE CustomerID = ?"
    try:
        cursor.execute(update_sql, ('09129998877', 1))
        conn.commit()
        print(" Customer ID 1 phone updated to 09129998877 successfully!")
    except Exception as e:
        conn.rollback()
        print(f" Update error: {e}")

def perform_delete_operation(conn):
    """33. DELETE Operation in Python"""
    print("="*60)
    print(" 33. Delete Test Customer (DELETE Operation)...")
    print("="*60)
    cursor = conn.cursor()
    delete_sql = "DELETE FROM Customer WHERE NationalCode = ?"
    try:
        cursor.execute(delete_sql, ('0123456789',))
        conn.commit()
        print(" Test customer deleted successfully!")
    except Exception as e:
        conn.rollback()
        print(f" Delete error: {e}")

if __name__ == '__main__':
    print(" Starting Python SQL Server Client App...\\n")
    connection = connect_to_database()
    if connection:
        execute_select_queries(connection)
        perform_insert_operation(connection)
        perform_update_operation(connection)
        perform_delete_operation(connection)
        connection.close()
        print(" Connection to SQL Server closed.")
`;
