-- ============================================================================
-- 15. Display All Customers
-- Description: Returns all fields and records from the Customer table.
-- ============================================================================
SELECT * FROM Customer;


-- ============================================================================
-- 16. Display Customers with More Than One Account
-- Description: Uses GROUP BY and HAVING to filter customers owning more than one bank account.
-- ============================================================================
SELECT c.CustomerID, c.FirstName, c.LastName, COUNT(a.AccountID) AS AccountCount
FROM Customer c
JOIN Account a ON c.CustomerID = a.CustomerID
GROUP BY c.CustomerID, c.FirstName, c.LastName
HAVING COUNT(a.AccountID) > 1;


-- ============================================================================
-- 17. Display Accounts with Balance Greater Than 10,000
-- Description: Uses a WHERE clause to filter active accounts with a balance greater than 10,000.
-- ============================================================================
SELECT * FROM Account WHERE Balance > 10000;


-- ============================================================================
-- 18. Display Total Number of Accounts per Branch
-- Description: Uses LEFT JOIN and COUNT to calculate total accounts opened at each branch.
-- ============================================================================
SELECT b.BranchID, b.BranchName, COUNT(a.AccountID) AS TotalAccounts
FROM Branch b
LEFT JOIN Account a ON b.BranchID = a.BranchID
GROUP BY b.BranchID, b.BranchName;


-- ============================================================================
-- 19. Display Customer Name along with Account Number
-- Description: INNER JOIN between Customer and Account tables displaying customer full name and account details.
-- ============================================================================
SELECT c.FirstName + ' ' + c.LastName AS CustomerName, a.AccountNumber, a.AccountType, a.Balance
FROM Customer c
JOIN Account a ON c.CustomerID = a.CustomerID;


-- ============================================================================
-- 20. Display Transactions for Each Customer
-- Description: Three-way JOIN between Customer, Account, and Transactions to list all incoming and outgoing customer transactions.
-- ============================================================================
SELECT c.FirstName + ' ' + c.LastName AS CustomerName, a.AccountNumber, t.TransactionID, t.TransactionType, t.Amount, t.TransactionDate
FROM Customer c
JOIN Account a ON c.CustomerID = a.CustomerID
JOIN Transactions t ON a.AccountID = t.FromAccountID OR a.AccountID = t.ToAccountID;


-- ============================================================================
-- 21. Display Customers Who Have Active Loans
-- Description: JOIN between Customer and Loan tables to retrieve a distinct list of loan recipient customers.
-- ============================================================================
SELECT DISTINCT c.CustomerID, c.FirstName, c.LastName, l.LoanID, l.LoanType, l.Amount
FROM Customer c
JOIN Loan l ON c.CustomerID = l.CustomerID;


-- ============================================================================
-- 22. Average Account Balance per Branch
-- Description: Calculates the AVG function on Account Balance grouped by bank branch.
-- ============================================================================
SELECT b.BranchID, b.BranchName, AVG(a.Balance) AS AvgBalance
FROM Branch b
JOIN Account a ON b.BranchID = a.BranchID
GROUP BY b.BranchID, b.BranchName;


-- ============================================================================
-- 23. Maximum Transaction Amount per Branch
-- Description: Uses MAX function to find the highest transaction amount for accounts belonging to each branch.
-- ============================================================================
SELECT b.BranchID, b.BranchName, MAX(t.Amount) AS MaxTransactionAmount
FROM Branch b
JOIN Account a ON b.BranchID = a.BranchID
JOIN Transactions t ON a.AccountID = t.FromAccountID OR a.AccountID = t.ToAccountID
GROUP BY b.BranchID, b.BranchName;


-- ============================================================================
-- 24. Number of Loans per Customer
-- Description: Uses LEFT JOIN with COUNT to accurately count loans per customer (including zero for no loans).
-- ============================================================================
SELECT c.CustomerID, c.FirstName, c.LastName, COUNT(l.LoanID) AS LoanCount
FROM Customer c
LEFT JOIN Loan l ON c.CustomerID = l.CustomerID
GROUP BY c.CustomerID, c.FirstName, c.LastName;


-- ============================================================================
-- 25. Display Customers Whose Total Balance Exceeds Overall Bank Average
-- Description: Subquery calculating overall average account balance and comparing it with each customer total balance.
-- ============================================================================
SELECT c.CustomerID, c.FirstName, c.LastName, SUM(a.Balance) AS TotalBalance
FROM Customer c
JOIN Account a ON c.CustomerID = a.CustomerID
GROUP BY c.CustomerID, c.FirstName, c.LastName
HAVING SUM(a.Balance) > (SELECT AVG(Balance) FROM Account);


-- ============================================================================
-- 26. Display Branch with the Maximum Number of Accounts
-- Description: Advanced nested query using ALL operator to identify the branch holding the highest number of active accounts.
-- ============================================================================
SELECT b.BranchID, b.BranchName, COUNT(a.AccountID) AS TotalAccounts
FROM Branch b
JOIN Account a ON b.BranchID = a.BranchID
GROUP BY b.BranchID, b.BranchName
HAVING COUNT(a.AccountID) >= ALL (
    SELECT COUNT(AccountID)
    FROM Account
    GROUP BY BranchID
);


-- ============================================================================
-- 27. Display Customers Who Have No Loans
-- Description: Uses NOT IN condition and Subquery to extract customers with no recorded loans.
-- ============================================================================
SELECT CustomerID, FirstName, LastName, Phone, Email
FROM Customer
WHERE CustomerID NOT IN (
    SELECT DISTINCT CustomerID
    FROM Loan
    WHERE CustomerID IS NOT NULL
);

