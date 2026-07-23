-- ============================================================================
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
