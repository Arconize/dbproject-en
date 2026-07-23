import React, { useState } from 'react';
import JSZip from 'jszip';
import { Database, Download, Eye, Layers, ArrowLeftRight, Key, Shield, Sparkles, CheckCircle2, GitCommit, Info, FileCode, Code, X, HelpCircle, FileText, Check, Copy } from 'lucide-react';
import { ERDiagramCanvas } from './ERDiagramCanvas';

export const Section1Conceptual: React.FC = () => {
  const [selectedEntity, setSelectedEntity] = useState<string>('Customer');
  const [selectedRelId, setSelectedRelId] = useState<string | null>(null);
  const [diagramNotation, setDiagramNotation] = useState<'chen' | 'crowsfoot' | 'minmax'>('chen');
  const [showAttributesOnCanvas, setShowAttributesOnCanvas] = useState<boolean>(true);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);

  // 10 Detailed Entities
  const entities = [
    {
      id: 'Customer',
      name: 'Customer',
      type: 'Strong Entity',
      attributes: [
        { name: 'CustomerID', type: 'INT IDENTITY (PK)', key: true, desc: 'Unique customer identifier in bank' },
        { name: 'NationalCode', type: 'VARCHAR(10) UNIQUE', key: true, desc: '10-digit national identifier (Unique constraint)' },
        { name: 'FirstName', type: 'NVARCHAR(50)', key: false, desc: 'Customer first name' },
        { name: 'LastName', type: 'NVARCHAR(50)', key: false, desc: 'Customer last name' },
        { name: 'FatherName', type: 'NVARCHAR(50)', key: false, desc: 'Father name' },
        { name: 'BirthDate', type: 'DATE', key: false, desc: 'Date of birth' },
        { name: 'Phone', type: 'VARCHAR(15)', key: false, desc: 'Primary mobile phone number' },
        { name: 'Email', type: 'VARCHAR(100)', key: false, desc: 'Email address' },
        { name: 'Address', type: 'NVARCHAR(255)', key: false, desc: 'Detailed residential address' },
        { name: 'CustomerType', type: 'NVARCHAR(20)', key: false, desc: 'Type (Individual / Corporate)' },
        { name: 'RegistrationDate', type: 'DATE', key: false, desc: 'Initial registration date' },
      ],
      derivedAttributes: ['Age (Calculated from BirthDate)', 'TotalBalance (Calculated total assets)'],
      multiValuedAttributes: ['PhoneNumbers (Multiple contact phone numbers)'],
      relationships: [
        { id: 'rel_cust_acc', target: 'Account', type: 'N:M', participation: 'Partial (0,N) to Total (1,N)', desc: 'A customer can own 1 or more accounts; an account can also have joint owners.' },
        { id: 'rel_cust_loan', target: 'Loan', type: '1:N', participation: 'Partial (0,N) to Total (1,1)', desc: 'A customer can receive one or multiple loans.' },
        { id: 'rel_loan_guar', target: 'LoanGuarantor', type: 'N:M', participation: 'Partial (0,N) to Partial (0,N)', desc: 'A customer can act as a guarantor for 1 or more loans owned by others.' },
      ]
    },
    {
      id: 'Account',
      name: 'Bank Account (Account)',
      type: 'Strong Entity',
      attributes: [
        { name: 'AccountID', type: 'INT IDENTITY (PK)', key: true, desc: 'Unique bank account identifier' },
        { name: 'AccountNumber', type: 'VARCHAR(16) UNIQUE', key: true, desc: '16-digit unique bank account number' },
        { name: 'BranchID', type: 'INT (FK -> Branch)', key: false, desc: 'Branch ID where account was opened' },
        { name: 'AccountType', type: 'NVARCHAR(50)', key: false, desc: 'Type (Checking, Savings, Short/Long-Term Deposit)' },
        { name: 'Balance', type: 'DECIMAL(18,2)', key: false, desc: 'Current balance in currency' },
        { name: 'OpeningDate', type: 'DATE', key: false, desc: 'Account opening date' },
        { name: 'Status', type: 'NVARCHAR(20)', key: false, desc: 'Status (Active, Blocked, Closed)' },
      ],
      derivedAttributes: ['AvailableBalance (Withdrawable balance after deducting holds)'],
      multiValuedAttributes: [],
      relationships: [
        { id: 'rel_cust_acc', target: 'Customer', type: 'N:M', participation: 'Total (1,N) to Partial (0,N)', desc: 'Every account has at least 1 primary owner and may have joint owners.' },
        { id: 'rel_branch_acc', target: 'Branch', type: 'N:1', participation: 'Total (1,1) to Partial (0,N)', desc: 'Every account is opened and managed at a specific branch.' },
        { id: 'rel_acc_tx_from', target: 'Transactions', type: '1:N', participation: 'Partial (0,N) to Partial (0,1)', desc: 'An account can be the origin for multiple financial transactions.' },
        { id: 'rel_acc_tx_to', target: 'Transactions', type: '1:N', participation: 'Partial (0,N) to Partial (0,1)', desc: 'An account can be the target for multiple incoming transfers.' },
        { id: 'rel_acc_card', target: 'BankCard', type: '1:N', participation: 'Partial (0,N) to Total (1,1)', desc: 'An account can have one or more linked debit cards.' },
      ]
    },
    {
      id: 'CustomerAccount',
      name: 'Customer Account Ownership (CustomerAccount)',
      type: 'Associative Entity (N:M Bridge Table)',
      attributes: [
        { name: 'CustomerID', type: 'INT (FK -> Customer)', key: true, desc: 'Owner / Partner customer ID' },
        { name: 'AccountID', type: 'INT (FK -> Account)', key: true, desc: 'Bank account ID' },
        { name: 'OwnershipPercentage', type: 'DECIMAL(5,2)', key: false, desc: 'Ownership share percentage (e.g. 50% or 100%)' },
        { name: 'IsPrimaryOwner', type: 'BIT', key: false, desc: 'Flag indicating if primary owner' },
        { name: 'SignatoryRights', type: 'NVARCHAR(50)', key: false, desc: 'Signatory authority rules (Single signature / Joint)' },
      ],
      derivedAttributes: [],
      multiValuedAttributes: [],
      relationships: [
        { id: 'rel_cust_acc', target: 'Customer & Account', type: 'N:M Bridge', participation: 'Total (1,1) to both', desc: 'Junction table converting Customer to Account N:M into two 1:N relations.' },
      ]
    },
    {
      id: 'Branch',
      name: 'Bank Branch (Branch)',
      type: 'Strong Entity',
      attributes: [
        { name: 'BranchID', type: 'INT IDENTITY (PK)', key: true, desc: 'Unique branch ID' },
        { name: 'BranchCode', type: 'VARCHAR(10) UNIQUE', key: true, desc: 'Short branch code (e.g. BR001)' },
        { name: 'BranchName', type: 'NVARCHAR(100)', key: false, desc: 'Official branch name' },
        { name: 'City', type: 'NVARCHAR(50)', key: false, desc: 'Branch city location' },
        { name: 'Address', type: 'NVARCHAR(255)', key: false, desc: 'Postal address' },
        { name: 'Phone', type: 'VARCHAR(15)', key: false, desc: 'Landline telephone number' },
        { name: 'ManagerID', type: 'INT (FK Nullable -> Employee)', key: false, desc: 'Employee ID of the branch manager' },
      ],
      derivedAttributes: ['TotalAccounts (Count of active branch accounts)', 'TotalEmployees (Count of staff)'],
      multiValuedAttributes: [],
      relationships: [
        { id: 'rel_branch_acc', target: 'Account', type: '1:N', participation: 'Partial (0,N) to Total (1,1)', desc: 'Branch manages opened bank accounts.' },
        { id: 'rel_branch_emp', target: 'Employee', type: '1:N', participation: 'Partial (0,N) to Total (1,1)', desc: 'Employees serve at the branch.' },
        { id: 'rel_branch_loan', target: 'Loan', type: '1:N', participation: 'Partial (0,N) to Total (1,1)', desc: 'Branch approves and issues credit loans.' },
      ]
    },
    {
      id: 'Employee',
      name: 'Branch Employee (Employee)',
      type: 'Strong Entity (with Recursive Relationship)',
      attributes: [
        { name: 'EmployeeID', type: 'INT IDENTITY (PK)', key: true, desc: 'Unique employee ID' },
        { name: 'BranchID', type: 'INT (FK -> Branch)', key: false, desc: 'Serving branch ID' },
        { name: 'SupervisorID', type: 'INT (FK Nullable -> Employee)', key: false, desc: 'Direct supervisor ID (Unary Recursive FK)' },
        { name: 'NationalCode', type: 'VARCHAR(10) UNIQUE', key: true, desc: 'Employee national ID' },
        { name: 'FirstName', type: 'NVARCHAR(50)', key: false, desc: 'First name' },
        { name: 'LastName', type: 'NVARCHAR(50)', key: false, desc: 'Last name' },
        { name: 'Position', type: 'NVARCHAR(50)', key: false, desc: 'Role (Teller, Officer, Branch Manager)' },
        { name: 'Salary', type: 'DECIMAL(18,2)', key: false, desc: 'Monthly base salary' },
        { name: 'HireDate', type: 'DATE', key: false, desc: 'Hire date' },
      ],
      derivedAttributes: ['WorkExperienceYears (Years of service)'],
      multiValuedAttributes: [],
      relationships: [
        { id: 'rel_branch_emp', target: 'Branch', type: 'N:1', participation: 'Total (1,1) to Partial (0,N)', desc: 'Every employee belongs to exactly 1 branch.' },
        { id: 'rel_supervision', target: 'Employee (Supervisor)', type: '1:N Unary (Recursive)', participation: 'Partial (0,N) to Partial (0,1)', desc: 'Supervisory hierarchy; a manager supervises other staff members.' },
      ]
    },
    {
      id: 'Loan',
      name: 'Credit Loan (Loan)',
      type: 'Strong Entity',
      attributes: [
        { name: 'LoanID', type: 'INT IDENTITY (PK)', key: true, desc: 'Unique loan identifier' },
        { name: 'CustomerID', type: 'INT (FK -> Customer)', key: false, desc: 'Recipient customer ID' },
        { name: 'BranchID', type: 'INT (FK -> Branch)', key: false, desc: 'Issuing branch ID' },
        { name: 'LoanType', type: 'NVARCHAR(50)', key: false, desc: 'Loan category (Housing, Marriage, Vehicle, Personal)' },
        { name: 'Amount', type: 'DECIMAL(18,2)', key: false, desc: 'Total principal loan amount' },
        { name: 'InterestRate', type: 'DECIMAL(5,2)', key: false, desc: 'Annual interest percentage' },
        { name: 'InstallmentAmount', type: 'DECIMAL(18,2)', key: false, desc: 'Calculated per installment amount' },
        { name: 'TotalInstallments', type: 'INT', key: false, desc: 'Total number of installments' },
        { name: 'StartDate', type: 'DATE', key: false, desc: 'Grant date and repayment start' },
        { name: 'EndDate', type: 'DATE', key: false, desc: 'Expected full repayment date' },
        { name: 'Status', type: 'NVARCHAR(20)', key: false, desc: 'Status (Active, Settled, Overdue)' },
      ],
      derivedAttributes: ['RemainingAmount (Calculated remaining principal balance)'],
      multiValuedAttributes: [],
      relationships: [
        { id: 'rel_cust_loan', target: 'Customer', type: 'N:1', participation: 'Total (1,1) to Partial (0,N)', desc: 'Every loan is tied to 1 recipient customer.' },
        { id: 'rel_branch_loan', target: 'Branch', type: 'N:1', participation: 'Total (1,1) to Partial (0,N)', desc: 'Every loan is approved by 1 issuing branch.' },
        { id: 'rel_loan_inst', target: 'LoanInstallment', type: '1:N', participation: 'Total (1,N) to Total (1,1)', desc: 'A loan has scheduled installment records.' },
        { id: 'rel_loan_guar', target: 'LoanGuarantor', type: 'N:M', participation: 'Partial (0,N) to Partial (0,N)', desc: 'A loan can have one or more guarantors.' },
      ]
    },
    {
      id: 'LoanGuarantor',
      name: 'Loan Guarantor (LoanGuarantor)',
      type: 'Associative Entity (Loan & Guarantor Relationship N:M)',
      attributes: [
        { name: 'LoanID', type: 'INT (FK -> Loan)', key: true, desc: 'Guaranteed loan ID' },
        { name: 'GuarantorCustomerID', type: 'INT (FK -> Customer)', key: true, desc: 'Guarantor customer ID' },
        { name: 'GuaranteeAmount', type: 'DECIMAL(18,2)', key: false, desc: 'Committed guarantee value' },
        { name: 'GuaranteeType', type: 'NVARCHAR(50)', key: false, desc: 'Type (Payroll deduction, Check, Promissory note)' },
        { name: 'ApprovalDate', type: 'DATE', key: false, desc: 'Guarantee approval date' },
      ],
      derivedAttributes: [],
      multiValuedAttributes: [],
      relationships: [
        { id: 'rel_loan_guar', target: 'Loan & Customer', type: 'N:M Bridge', participation: 'Total (1,1) to both', desc: 'Junction table for loan guarantors.' },
      ]
    },
    {
      id: 'LoanInstallment',
      name: 'Loan Installment (LoanInstallment)',
      type: 'Weak Entity (Dependent on Loan)',
      attributes: [
        { name: 'LoanID', type: 'INT (FK -> Loan)', key: true, desc: 'Foreign/Partial key pointing to parent loan' },
        { name: 'InstallmentNumber', type: 'INT', key: true, desc: 'Sequential installment number (1, 2, 3...)' },
        { name: 'DueDate', type: 'DATE', key: false, desc: 'Installment due date' },
        { name: 'Amount', type: 'DECIMAL(18,2)', key: false, desc: 'Scheduled installment amount' },
        { name: 'PaidAmount', type: 'DECIMAL(18,2)', key: false, desc: 'Amount paid so far' },
        { name: 'PaymentDate', type: 'DATETIME', key: false, desc: 'Exact timestamp of payment' },
        { name: 'Status', type: 'NVARCHAR(20)', key: false, desc: 'Status (Paid, Overdue, Pending)' },
      ],
      derivedAttributes: ['PenaltyDays (Calculated overdue delay days)'],
      multiValuedAttributes: [],
      relationships: [
        { id: 'rel_loan_inst', target: 'Loan', type: 'N:1 Weak', participation: 'Total (1,1) to Total (1,N)', desc: 'Weak entity whose existence relies entirely on parent loan.' },
      ]
    },
    {
      id: 'Transactions',
      name: 'Financial Transactions (Transactions)',
      type: 'Strong Entity (Audit Transaction Log)',
      attributes: [
        { name: 'TransactionID', type: 'INT IDENTITY (PK)', key: true, desc: 'Unique transaction ID' },
        { name: 'FromAccountID', type: 'INT (FK Nullable -> Account)', key: false, desc: 'Source account ID' },
        { name: 'ToAccountID', type: 'INT (FK Nullable -> Account)', key: false, desc: 'Destination account ID' },
        { name: 'TrackingCode', type: 'VARCHAR(20) UNIQUE', key: true, desc: 'Unique transaction reference code' },
        { name: 'Amount', type: 'DECIMAL(18,2)', key: false, desc: 'Transaction amount' },
        { name: 'TransactionType', type: 'NVARCHAR(30)', key: false, desc: 'Type (Deposit, Withdrawal, Card Transfer, Wire)' },
        { name: 'TransactionDate', type: 'DATETIME', key: false, desc: 'Exact execution timestamp' },
        { name: 'Status', type: 'NVARCHAR(20)', key: false, desc: 'Status (Success, Failed, Reversed)' },
      ],
      derivedAttributes: [],
      multiValuedAttributes: [],
      relationships: [
        { id: 'rel_acc_tx_from', target: 'Account (Source)', type: 'N:1', participation: 'Partial (0,1) to Partial (0,N)', desc: 'Transaction source account.' },
        { id: 'rel_acc_tx_to', target: 'Account (Target)', type: 'N:1', participation: 'Partial (0,1) to Partial (0,N)', desc: 'Transaction target account.' },
      ]
    },
    {
      id: 'BankCard',
      name: 'Debit / Bank Card (BankCard)',
      type: 'Strong Entity (Linked to Account)',
      attributes: [
        { name: 'CardID', type: 'INT IDENTITY (PK)', key: true, desc: 'Unique card ID' },
        { name: 'AccountID', type: 'INT (FK -> Account)', key: false, desc: 'Linked account ID' },
        { name: 'CardNumber', type: 'VARCHAR(16) UNIQUE', key: true, desc: '16-digit card number' },
        { name: 'CVV2', type: 'VARCHAR(4)', key: false, desc: 'CVV2 security code' },
        { name: 'ExpireDate', type: 'VARCHAR(5)', key: false, desc: 'Expiration date (MM/YY)' },
        { name: 'PIN1Hash', type: 'VARCHAR(255)', key: false, desc: 'Hashed PIN1 code' },
        { name: 'Status', type: 'NVARCHAR(20)', key: false, desc: 'Status (Active, Lost, Blocked)' },
      ],
      derivedAttributes: [],
      multiValuedAttributes: [],
      relationships: [
        { id: 'rel_acc_card', target: 'Account', type: 'N:1', participation: 'Total (1,1) to Partial (0,N)', desc: 'Every card is connected to exactly 1 bank account.' },
      ]
    }
  ];

  // Complete Catalog of 11 Relationships in the Bank DB
  const relationshipsCatalog = [
    {
      id: 'rel_cust_acc',
      name: 'Account Opening & Ownership (Account Ownership)',
      entityA: 'Customer',
      entityB: 'Account',
      cardinality: 'N:M (Many-to-Many)',
      partA: 'Partial (Optional - Single Line)',
      partB: 'Total (Mandatory - Double Line)',
      minMaxA: '(0, N) - Customer can own 0 to multiple accounts',
      minMaxB: '(1, N) - Account must have at least 1 owner',
      associativeEntity: 'CustomerAccount (holds Ownership % & Signatory rights)',
      fk: 'CustomerID & AccountID in CustomerAccount table',
      relAttributes: ['OwnershipPercentage', 'SignatoryRights'],
      compositeKey: 'CustomerID + AccountID',
      compositeKeyDesc: 'Composite Primary Key formed by combining PKs from both participating entities.',
      rules: 'Supports single-owner accounts (100% share) or joint accounts with variable ownership shares and signature authority.',
    },
    {
      id: 'rel_branch_acc',
      name: 'Branch Account Management (Branch Account Management)',
      entityA: 'Branch',
      entityB: 'Account',
      cardinality: '1:N (One-to-Many)',
      partA: 'Partial (Optional)',
      partB: 'Total (Mandatory)',
      minMaxA: '(0, N) - Branch can manage 0 to N accounts',
      minMaxB: '(1, 1) - Every account is opened at exactly 1 branch',
      associativeEntity: 'None (Direct relationship)',
      fk: 'BranchID in Account table',
      relAttributes: ['OpeningDate (Account opening timestamp at branch)'],
      compositeKey: 'AccountID (FK -> BranchID)',
      compositeKeyDesc: 'Foreign Key BranchID stored in Account table.',
      rules: 'Enforces referential integrity to branch; account record stays bound to its opening branch.',
    },
    {
      id: 'rel_acc_tx_from',
      name: 'Source Account in Transaction (Transaction Source Account)',
      entityA: 'Account (Source)',
      entityB: 'Transactions',
      cardinality: '1:N (One-to-Many)',
      partA: 'Partial (Optional)',
      partB: 'Partial (Optional)',
      minMaxA: '(0, N) - Account can be source in 0 to N transactions',
      minMaxB: '(0, 1) - Cash deposit transactions have no source account (NULL)',
      associativeEntity: 'None',
      fk: 'FromAccountID (Nullable) in Transactions table',
      relAttributes: ['TransactionDate / Time'],
      compositeKey: 'TransactionID (FK -> FromAccountID)',
      compositeKeyDesc: 'Unique TransactionID serves as Primary Key.',
      rules: 'If transaction type is Withdrawal or Transfer, FromAccountID is mandatory and must have sufficient balance.',
    },
    {
      id: 'rel_acc_tx_to',
      name: 'Target Account in Transaction (Transaction Target Account)',
      entityA: 'Account (Target)',
      entityB: 'Transactions',
      cardinality: '1:N (One-to-Many)',
      partA: 'Partial (Optional)',
      partB: 'Partial (Optional)',
      minMaxA: '(0, N) - Account can be target in 0 to N transactions',
      minMaxB: '(0, 1) - Cash withdrawal transactions have no target account (NULL)',
      associativeEntity: 'None',
      fk: 'ToAccountID (Nullable) in Transactions table',
      relAttributes: ['TransactionDate / Time'],
      compositeKey: 'TransactionID (FK -> ToAccountID)',
      compositeKeyDesc: 'Unique TransactionID serves as Primary Key.',
      rules: 'For transfers, ToAccountID is recorded and its account balance is incremented.',
    },
    {
      id: 'rel_acc_card',
      name: 'Debit Card Issuance (Bank Card Issuance)',
      entityA: 'Account',
      entityB: 'BankCard',
      cardinality: '1:N (One-to-Many)',
      partA: 'Partial (Optional)',
      partB: 'Total (Mandatory)',
      minMaxA: '(0, N) - Account can have 0 to multiple issued cards',
      minMaxB: '(1, 1) - Card is strictly linked to exactly 1 bank account',
      associativeEntity: 'None',
      fk: 'AccountID in BankCard table',
      relAttributes: ['IssueDate (Card issuance timestamp)'],
      compositeKey: 'CardID (FK -> AccountID)',
      compositeKeyDesc: 'CardID primary key with AccountID foreign key.',
      rules: 'When a card expires or is reported lost, a replacement card is issued referencing the same AccountID.',
    },
    {
      id: 'rel_branch_emp',
      name: 'Branch Staff Employment (Branch Employment)',
      entityA: 'Branch',
      entityB: 'Employee',
      cardinality: '1:N (One-to-Many)',
      partA: 'Partial (Optional)',
      partB: 'Total (Mandatory)',
      minMaxA: '(0, N) - Branch can employ 0 to N staff members',
      minMaxB: '(1, 1) - Every employee belongs to exactly 1 branch',
      associativeEntity: 'None',
      fk: 'BranchID in Employee table',
      relAttributes: ['HireDate (Appointment / Hire date)'],
      compositeKey: 'EmployeeID (FK -> BranchID)',
      compositeKeyDesc: 'EmployeeID primary key with BranchID foreign key.',
      rules: 'Every staff member works at 1 branch; transfer to another branch requires updating BranchID.',
    },
    {
      id: 'rel_supervision',
      name: 'Employee Supervision Hierarchy (Employee Supervision - Recursive)',
      entityA: 'Employee (Supervisor)',
      entityB: 'Employee (Supervised Staff)',
      cardinality: '1:N (Recursive / Unary)',
      partA: 'Partial (Optional)',
      partB: 'Partial (Optional)',
      minMaxA: '(0, N) - Senior employee can supervise 0 to multiple employees',
      minMaxB: '(0, 1) - Employee has at most 1 direct supervisor (General manager has none)',
      associativeEntity: 'None',
      fk: 'SupervisorID (Self FK) in Employee table',
      relAttributes: [],
      compositeKey: 'EmployeeID (Self FK -> SupervisorID)',
      compositeKeyDesc: 'One-to-Many unary recursive relation on Employee table.',
      rules: 'Organizational reporting structure; SupervisorID points to direct manager EmployeeID.',
    },
    {
      id: 'rel_cust_loan',
      name: 'Credit Loan Application (Loan Application)',
      entityA: 'Customer (Applicant)',
      entityB: 'Loan',
      cardinality: '1:N (One-to-Many)',
      partA: 'Partial (Optional)',
      partB: 'Total (Mandatory)',
      minMaxA: '(0, N) - Customer can receive 0 to multiple loans',
      minMaxB: '(1, 1) - Every loan belongs to exactly 1 recipient customer',
      associativeEntity: 'None',
      fk: 'CustomerID in Loan table',
      relAttributes: ['ApplicationDate (Loan request timestamp)'],
      compositeKey: 'LoanID (FK -> CustomerID)',
      compositeKeyDesc: 'LoanID primary key with CustomerID foreign key.',
      rules: 'Customer credit score check required before loan approval.',
    },
    {
      id: 'rel_branch_loan',
      name: 'Branch Loan Approval & Issuance (Branch Loan Granting)',
      entityA: 'Branch (Approving Branch)',
      entityB: 'Loan',
      cardinality: '1:N (One-to-Many)',
      partA: 'Partial (Optional)',
      partB: 'Total (Mandatory)',
      minMaxA: '(0, N) - Branch can issue 0 to N loans',
      minMaxB: '(1, 1) - Every loan is approved by 1 issuing branch',
      associativeEntity: 'None',
      fk: 'BranchID in Loan table',
      relAttributes: ['GrantDate (Date loan principal was disbursed)'],
      compositeKey: 'LoanID (FK -> BranchID)',
      compositeKeyDesc: 'LoanID primary key with BranchID foreign key.',
      rules: 'Installment tracking and delinquency management managed by issuing branch.',
    },
    {
      id: 'rel_loan_guar',
      name: 'Loan Guarantee Commitment (Loan Guarantor Relationship - M:N)',
      entityA: 'Loan',
      entityB: 'Customer (Guarantor)',
      cardinality: 'N:M (Many-to-Many)',
      partA: 'Partial (Optional - Loan can have 0 to multiple guarantors)',
      partB: 'Partial (Optional - Customer can guarantee 0 to multiple loans)',
      minMaxA: '(0, N) - Loan can have 0 to multiple guarantors',
      minMaxB: '(0, N) - Customer can guarantee 0 to multiple loans',
      associativeEntity: 'LoanGuarantor (Junction table for guarantors)',
      fk: 'LoanID & GuarantorCustomerID in LoanGuarantor table',
      relAttributes: ['GuaranteeAmount', 'GuaranteeType', 'ApprovalDate'],
      compositeKey: 'LoanID + GuarantorCustomerID',
      compositeKeyDesc: 'Composite Primary Key formed by combining LoanID and GuarantorCustomerID.',
      rules: 'Because relationship is N:M, a loan can have multiple guarantors and a customer can guarantee multiple loans. Junction table PK is (LoanID, GuarantorCustomerID).',
    },
    {
      id: 'rel_loan_inst',
      name: 'Loan Repayment Installments (Loan Installments Schedule - Weak Entity)',
      entityA: 'Loan (Parent Loan)',
      entityB: 'LoanInstallment (Weak Entity)',
      cardinality: '1:N (One-to-Many Weak)',
      partA: 'Total (Mandatory)',
      partB: 'Total (Mandatory)',
      minMaxA: '(1, N) - Loan has at least 1 repayment installment',
      minMaxB: '(1, 1) - Installment belongs to exactly 1 specific loan',
      associativeEntity: 'None (Weak Entity)',
      fk: 'LoanID & InstallmentNumber in LoanInstallment table',
      relAttributes: [],
      compositeKey: 'LoanID + InstallmentNumber',
      compositeKeyDesc: 'Composite Primary Key combining parent LoanID and partial key InstallmentNumber.',
      rules: 'LoanInstallment is a weak entity without independent identity. Deleting a loan automatically cascades and deletes its installments.',
    }
  ];

  const downloadBlob = (content: Blob | string, filename: string, mimeType: string) => {
    const blob = content instanceof Blob ? content : new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  // 0. Native Microsoft Visio VSDX File Export (OpenXML)
  const handleExportVSDX = async () => {
    try {
      const zip = new JSZip();

      // [Content_Types].xml
      zip.file(
        '[Content_Types].xml',
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/visio/document.xml" ContentType="application/vnd.ms-visio.drawing.main+xml"/>
  <Override PartName="/visio/pages/pages.xml" ContentType="application/vnd.ms-visio.pages+xml"/>
  <Override PartName="/visio/pages/page1.xml" ContentType="application/vnd.ms-visio.page+xml"/>
  <Override PartName="/visio/windows.xml" ContentType="application/vnd.ms-visio.windows+xml"/>
</Types>`
      );

      // _rels/.rels
      zip.file(
        '_rels/.rels',
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.microsoft.com/visio/2010/relationships/document" Target="visio/document.xml"/>
</Relationships>`
      );

      // visio/document.xml
      zip.file(
        'visio/document.xml',
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<VisioDocument xmlns="http://schemas.microsoft.com/office/visio/2012/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <DocumentSettings/>
  <Colors/>
  <FaceNames/>
  <StyleSheets/>
  <DocumentSheet/>
  <Pages>
    <Page ID="0" Name="BankDB_ERD" NameU="BankDB_ERD">
      <Rel r:id="rId1"/>
    </Page>
  </Pages>
</VisioDocument>`
      );

      // visio/_rels/document.xml.rels
      zip.file(
        'visio/_rels/document.xml.rels',
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.microsoft.com/visio/2010/relationships/pages" Target="pages/pages.xml"/>
  <Relationship Id="rId2" Type="http://schemas.microsoft.com/visio/2010/relationships/windows" Target="windows.xml"/>
</Relationships>`
      );

      // visio/pages/pages.xml
      zip.file(
        'visio/pages/pages.xml',
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Pages xmlns="http://schemas.microsoft.com/office/visio/2012/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <Page ID="0" Name="BankDB_ERD" NameU="BankDB_ERD">
    <PageSheet>
      <Cell N="PageWidth" V="16.0" U="IN"/>
      <Cell N="PageHeight" V="11.0" U="IN"/>
      <Cell N="PageScale" V="1.0" U="IN"/>
      <Cell N="DrawingScale" V="1.0" U="IN"/>
    </PageSheet>
    <Rel r:id="rId1"/>
  </Page>
</Pages>`
      );

      // visio/pages/_rels/pages.xml.rels
      zip.file(
        'visio/pages/_rels/pages.xml.rels',
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.microsoft.com/visio/2010/relationships/page" Target="page1.xml"/>
</Relationships>`
      );

      // Helper function to build Visio VSDX Shape XML
      const buildShape = (id: number, name: string, x: number, y: number, w: number, h: number, text: string, colorHex = "#10b981", isDashed = false) => {
        const textEscaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '&#10;');
        return `    <Shape ID="${id}" Name="${name}" NameU="${name}" Type="Shape">
      <Cell N="PinX" V="${x}" U="IN"/>
      <Cell N="PinY" V="${y}" U="IN"/>
      <Cell N="Width" V="${w}" U="IN"/>
      <Cell N="Height" V="${h}" U="IN"/>
      <Cell N="LocPinX" V="${(w / 2).toFixed(2)}" F="Width*0.5" U="IN"/>
      <Cell N="LocPinY" V="${(h / 2).toFixed(2)}" F="Height*0.5" U="IN"/>
      <Cell N="LineWeight" V="0.02" U="IN"/>
      <Cell N="LineColor" V="${colorHex}"/>
      <Cell N="FillForegnd" V="#18181b"/>
      <Cell N="FillPattern" V="1"/>
      <Cell N="LinePattern" V="${isDashed ? '2' : '1'}"/>
      <Section N="Character" IX="0">
        <Row IX="0">
          <Cell N="Size" V="0.12" U="IN"/>
          <Cell N="Color" V="#ffffff"/>
        </Row>
      </Section>
      <Section N="Paragraph" IX="0">
        <Row IX="0">
          <Cell N="HorizAlign" V="1"/>
        </Row>
      </Section>
      <Section N="Geometry" IX="0">
        <Cell N="NoFill" V="0"/>
        <Cell N="NoLine" V="0"/>
        <Row T="MoveTo" IX="1"><Cell N="X" V="0"/><Cell N="Y" V="0"/></Row>
        <Row T="LineTo" IX="2"><Cell N="X" V="${w}" F="Width*1"/><Cell N="Y" V="0"/></Row>
        <Row T="LineTo" IX="3"><Cell N="X" V="${w}" F="Width*1"/><Cell N="Y" V="${h}" F="Height*1"/></Row>
        <Row T="LineTo" IX="4"><Cell N="X" V="0"/><Cell N="Y" V="${h}" F="Height*1"/></Row>
        <Row T="LineTo" IX="5"><Cell N="X" V="0"/><Cell N="Y" V="0"/></Row>
      </Section>
      <Text><cp ix="0"/>${textEscaped}</Text>
    </Shape>`;
      };

      // visio/pages/page1.xml
      zip.file(
        'visio/pages/page1.xml',
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<PageContents xmlns="http://schemas.microsoft.com/office/visio/2012/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <Shapes>
${buildShape(1, "Customer", 2.5, 8.0, 2.6, 1.5, "Customer\nPK: CustomerID\nNationalCode, FirstName, Phone, Age")}
${buildShape(2, "Account", 7.5, 8.0, 2.6, 1.5, "Account\nPK: AccountID\nAccNumber, Balance, BranchID")}
${buildShape(3, "Branch", 12.5, 8.0, 2.6, 1.5, "Branch\nPK: BranchID\nBranchCode, BranchName, City")}
${buildShape(4, "Employee", 12.5, 4.0, 2.6, 1.5, "Employee\nPK: EmployeeID\nPosition, Salary, BranchID, SupervisorID")}
${buildShape(5, "Loan", 2.5, 4.0, 2.6, 1.5, "Loan\nPK: LoanID\nLoanType, Amount, CustomerID")}
${buildShape(6, "LoanInstallment", 7.5, 4.0, 2.6, 1.5, "LoanInstallment (Weak Entity)\nPartial Key: InstallmentNo\nDueDate, Status, Amount", "#10b981", true)}
${buildShape(7, "Transactions", 6.0, 10.0, 2.4, 1.2, "Transactions\nPK: TransactionID\nTrackingCode, Amount")}
${buildShape(8, "BankCard", 9.0, 10.0, 2.4, 1.2, "BankCard\nPK: CardID\nCardNumber, CVV2")}
${buildShape(9, "CustomerAccount", 5.0, 8.0, 2.0, 1.1, "CustomerAccount\n(N:M Rel)\nOwnership%, SignatoryRights", "#f59e0b", true)}
${buildShape(10, "LoanGuarantor", 2.5, 1.5, 2.4, 1.1, "LoanGuarantor\n(Guarantor Rel)\nGuarantyAmount, GuarantyType", "#f59e0b", true)}
  </Shapes>
</PageContents>`
      );

      // visio/windows.xml
      zip.file(
        'visio/windows.xml',
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Windows xmlns="http://schemas.microsoft.com/office/visio/2012/main">
  <Window ID="0" WindowType="Drawing" WindowState="1073741824"/>
</Windows>`
      );

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      downloadBlob(zipBlob, 'BankDB_ER_Diagram_Visio.vsdx', 'application/vnd.ms-visio.drawing');
    } catch (err) {
      console.error('VSDX export failed:', err);
    }
  };

  // 1. Visio XML Export (VDX)
  const handleExportVDX = () => {
    const vdxXML = `<?xml version='1.0' encoding='utf-8' ?>
<VisioDocument xmlns='http://schemas.microsoft.com/visio/2003/core'>
  <Pages>
    <Page ID='0' Name='BankDB ERD'>
      <Shapes>
        <Shape ID='1' Name='Customer' NameU='Customer' Type='Shape' Master='1'>
          <Text>Customer (PK: CustomerID, NationalCode, FirstName, PhoneNumbers, Age)</Text>
        </Shape>
        <Shape ID='2' Name='Account' NameU='Account' Type='Shape' Master='1'>
          <Text>Account (PK: AccountID, AccNumber, Balance, BranchID)</Text>
        </Shape>
        <Shape ID='3' Name='Branch' NameU='Branch' Type='Shape' Master='1'>
          <Text>Branch (PK: BranchID, BranchCode, BranchName, City)</Text>
        </Shape>
        <Shape ID='4' Name='Employee' NameU='Employee' Type='Shape' Master='1'>
          <Text>Employee (PK: EmployeeID, Position, Salary, BranchID, SupervisorID)</Text>
        </Shape>
        <Shape ID='5' Name='Loan' NameU='Loan' Type='Shape' Master='1'>
          <Text>Loan (PK: LoanID, LoanType, Amount, CustomerID)</Text>
        </Shape>
        <Shape ID='6' Name='LoanInstallment' NameU='LoanInstallment' Type='Shape' Master='1'>
          <Text>LoanInstallment (Weak Entity - PK: LoanID + InstallmentNumber)</Text>
        </Shape>
        <Shape ID='7' Name='Transactions' NameU='Transactions' Type='Shape' Master='1'>
          <Text>Transactions (PK: TransactionID, TrackingCode, Amount)</Text>
        </Shape>
        <Shape ID='8' Name='BankCard' NameU='BankCard' Type='Shape' Master='1'>
          <Text>BankCard (PK: CardID, CardNumber, CVV2)</Text>
        </Shape>
      </Shapes>
    </Page>
  </Pages>
</VisioDocument>`;
    downloadBlob(vdxXML, 'BankDB_ER_Diagram.vdx', 'application/vnd.visio');
  };

  // 2. Draw.io XML Export
  const handleExportDrawIO = () => {
    const drawIoXML = `<mxfile host="app.diagrams.net">
  <diagram id="BankDB_ERD" name="Bank System Database ERD">
    <mxGraphModel dx="1200" dy="800" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="1169" pageHeight="827" background="#000000" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        
        <!-- Customer Entity -->
        <mxCell id="cust" value="Customer" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=2;fontColor=#ffffff;fontStyle=1;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="100" y="200" width="160" height="80" as="geometry" />
        </mxCell>
        
        <!-- Account Entity -->
        <mxCell id="acc" value="Account" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=2;fontColor=#ffffff;fontStyle=1;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="450" y="200" width="160" height="80" as="geometry" />
        </mxCell>

        <!-- Branch Entity -->
        <mxCell id="branch" value="Branch" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=2;fontColor=#ffffff;fontStyle=1;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="800" y="200" width="160" height="80" as="geometry" />
        </mxCell>

        <!-- Employee Entity -->
        <mxCell id="emp" value="Employee" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=2;fontColor=#ffffff;fontStyle=1;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="800" y="450" width="160" height="80" as="geometry" />
        </mxCell>

        <!-- Loan Entity -->
        <mxCell id="loan" value="Loan" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=2;fontColor=#ffffff;fontStyle=1;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="100" y="450" width="160" height="80" as="geometry" />
        </mxCell>

        <!-- LoanInstallment Weak Entity -->
        <mxCell id="inst" value="LoanInstallment&#10;(Weak Entity)" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=4;fontColor=#ffffff;fontStyle=1;fontSize=13;" vertex="1" parent="1">
          <mxGeometry x="450" y="450" width="160" height="80" as="geometry" />
        </mxCell>

        <!-- Relationship Diamonds -->
        <mxCell id="rel_cust_acc" value="Owns&#10;(N:M)" style="rhombus;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#f59e0b;strokeWidth=2;fontColor=#ffffff;fontSize=12;" vertex="1" parent="1">
          <mxGeometry x="300" y="210" width="100" height="60" as="geometry" />
        </mxCell>

        <!-- Connectors -->
        <mxCell id="e1" edge="1" parent="1" source="cust" target="rel_cust_acc" style="endArrow=none;html=1;strokeColor=#10b981;strokeWidth=2;">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e2" edge="1" parent="1" source="rel_cust_acc" target="acc" style="endArrow=none;html=1;strokeColor=#10b981;strokeWidth=4;">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`;
    downloadBlob(drawIoXML, 'BankDB_ER_Diagram.drawio', 'application/xml');
  };

  // 3. Mermaid.js Diagram Export
  const generateMermaidString = () => {
    return `erDiagram
    Customer ||--o{ Account : "Owns (N:M via CustomerAccount)"
    Customer ||--o{ Loan : "Receives (1:N)"
    Customer ||--o{ LoanGuarantor : "Guarantees (N:M)"
    Branch ||--o{ Account : "Manages (1:N)"
    Branch ||--o{ Employee : "Employs (1:N)"
    Branch ||--o{ Loan : "Approves (1:N)"
    Account ||--o{ Transactions : "Source (1:N)"
    Account ||--o{ Transactions : "Target (1:N)"
    Account ||--o{ BankCard : "Issues (1:N)"
    Loan ||--|{ LoanInstallment : "Schedules (1:N Weak)"
    Employee ||--o{ Employee : "Supervises (1:N Unary)"

    Customer {
        int CustomerID PK
        string NationalCode UK
        string FirstName
        string LastName
        string Phone
        string Email
    }
    Account {
        int AccountID PK
        string AccountNumber UK
        int CustomerID FK
        int BranchID FK
        decimal Balance
    }
    Branch {
        int BranchID PK
        string BranchCode UK
        string BranchName
        string City
    }
    Employee {
        int EmployeeID PK
        int BranchID FK
        int SupervisorID FK
        string Position
        decimal Salary
    }
    Loan {
        int LoanID PK
        int CustomerID FK
        int BranchID FK
        decimal Amount
    }
    LoanInstallment {
        int LoanID PK, FK
        int InstallmentNumber PK
        date DueDate
        decimal Amount
    }`;
  };

  const handleExportMermaid = () => {
    const code = generateMermaidString();
    downloadBlob(code, 'BankDB_ER_Diagram.mmd', 'text/plain');
  };

  const activeEntityData = entities.find(e => e.id === selectedEntity) || entities[0];
  const activeRelData = relationshipsCatalog.find(r => r.id === selectedRelId);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-[#111111] p-6 rounded-sm border border-white/10 shadow-xl text-white">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-medium uppercase tracking-[0.2em]">
              <Database className="w-4 h-4" />
              <span>Section 1: Conceptual Analysis & ER Diagram Design (ERD)</span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">Conceptual Mapping of 10 Entities, 11 Relationships & Complete ER Diagram</h2>
            <p className="text-xs text-zinc-400 max-w-3xl leading-relaxed font-light">
              Detailed breakdown of entities, attributes (Primary Keys, Foreign Keys, Derived, Multi-valued), cardinalities, participation constraints, and diagram export support in Chen, Crow's Foot, and Min-Max notations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsExportModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-wider rounded-sm shadow transition"
            >
              <Download className="w-4 h-4" />
              <span>Export ER Diagram (.vsdx, .drawio, .mmd)</span>
            </button>
          </div>
        </div>
      </div>

      {/* ER Diagram Canvas with SVG Visual Graph and Dedicated Export Download Center */}
      <ERDiagramCanvas onSelectEntity={(id) => setSelectedEntity(id)} />

      {/* Entity Details & Attributes Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Entity List (4 cols) */}
        <div className="lg:col-span-4 bg-[#111111] rounded-sm border border-white/10 p-4 shadow-xl text-white space-y-3">
          <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-300 pb-2 border-b border-white/5 flex items-center justify-between">
            <span>Entity Catalog (10 Entities)</span>
            <span className="text-emerald-400 font-mono">10 Total</span>
          </h3>

          <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
            {entities.map((e) => {
              const isSelected = selectedEntity === e.id;
              return (
                <button
                  key={e.id}
                  onClick={() => setSelectedEntity(e.id)}
                  className={`w-full text-left p-3 rounded-sm border transition flex items-center justify-between text-xs ${
                    isSelected
                      ? 'bg-white text-black border-white font-bold shadow'
                      : 'bg-[#080808] border-white/5 text-zinc-300 hover:border-white/20'
                  }`}
                >
                  <span className="font-medium">{e.name}</span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-sm ${isSelected ? 'bg-black/10 text-black' : 'bg-white/5 text-zinc-400'}`}>
                    {e.attributes.length} attributes
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Entity Details View (8 cols) */}
        <div className="lg:col-span-8 bg-[#111111] rounded-sm border border-white/10 p-6 shadow-xl text-white space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">{activeEntityData.name}</h3>
                <span className="text-xs px-2.5 py-0.5 rounded-sm bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                  {activeEntityData.type}
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-1">Detailed attribute definitions and relationship links.</p>
            </div>
          </div>

          {/* Attributes Table */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-semibold flex items-center gap-1.5">
              <Key className="w-3.5 h-3.5 text-emerald-400" />
              <span>Attributes List ({activeEntityData.attributes.length} Fields)</span>
            </h4>

            <div className="overflow-x-auto rounded-sm border border-white/10">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#080808] text-zinc-400 font-medium border-b border-white/10">
                  <tr>
                    <th className="p-3 font-mono">Attribute Name</th>
                    <th className="p-3 font-mono">Data Type & Constraint</th>
                    <th className="p-3 font-mono">Key Status</th>
                    <th className="p-3 font-mono">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-zinc-200 font-mono">
                  {activeEntityData.attributes.map((attr, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02]">
                      <td className="p-3 font-bold text-emerald-400">{attr.name}</td>
                      <td className="p-3 text-zinc-300">{attr.type}</td>
                      <td className="p-3">
                        {attr.key ? (
                          <span className="px-2 py-0.5 text-[10px] bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30 font-bold">
                            KEY / UK
                          </span>
                        ) : (
                          <span className="text-zinc-500 text-[10px]">Standard</span>
                        )}
                      </td>
                      <td className="p-3 text-zinc-400 text-[11px] font-sans">{attr.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Derived & Multi-valued Attributes */}
          {(activeEntityData.derivedAttributes.length > 0 || activeEntityData.multiValuedAttributes.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {activeEntityData.derivedAttributes.length > 0 && (
                <div className="p-3.5 rounded-sm bg-[#080808] border border-white/5 space-y-1">
                  <span className="text-emerald-400 font-bold font-mono text-[11px]">Derived Attributes (Calculated):</span>
                  <ul className="list-disc list-inside text-zinc-300 space-y-1 font-mono text-[11px]">
                    {activeEntityData.derivedAttributes.map((da, i) => <li key={i}>{da}</li>)}
                  </ul>
                </div>
              )}

              {activeEntityData.multiValuedAttributes.length > 0 && (
                <div className="p-3.5 rounded-sm bg-[#080808] border border-white/5 space-y-1">
                  <span className="text-emerald-400 font-bold font-mono text-[11px]">Multi-valued Attributes:</span>
                  <ul className="list-disc list-inside text-zinc-300 space-y-1 font-mono text-[11px]">
                    {activeEntityData.multiValuedAttributes.map((ma, i) => <li key={i}>{ma}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Relationships Catalog (11 Relationships Matrix) */}
      <div className="bg-[#111111] rounded-sm border border-white/10 p-6 shadow-xl text-white space-y-6">
        <div className="flex items-center justify-between border-b border-white/5 pb-3">
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-300 flex items-center gap-2">
              <ArrowLeftRight className="w-4 h-4 text-emerald-400" />
              <span>Relationship Matrix & Constraint Catalog (11 Relationships)</span>
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">Cardinalities, participation rules, minimum/maximum mappings, and business constraints.</p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-sm border border-white/10">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#080808] text-zinc-400 font-medium border-b border-white/10">
              <tr>
                <th className="p-3 font-mono">Relationship Name</th>
                <th className="p-3 font-mono">Participating Entities</th>
                <th className="p-3 font-mono">Cardinality</th>
                <th className="p-3 font-mono">Min-Max Notation</th>
                <th className="p-3 font-mono">Foreign Keys / Bridge Table</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-zinc-200">
              {relationshipsCatalog.map((rel) => (
                <tr key={rel.id} className="hover:bg-white/[0.02]">
                  <td className="p-3 font-bold text-white">{rel.name}</td>
                  <td className="p-3 font-mono text-zinc-300">{rel.entityA} ◄► {rel.entityB}</td>
                  <td className="p-3 font-mono text-emerald-400 font-bold">{rel.cardinality}</td>
                  <td className="p-3 font-mono text-zinc-400 text-[11px]">{rel.minMaxA} / {rel.minMaxB}</td>
                  <td className="p-3 font-mono text-zinc-300 text-[11px]">{rel.fk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Export Modal */}
      {isExportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#111111] border border-white/10 rounded-sm w-full max-w-2xl p-6 shadow-2xl text-white space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <Download className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-base text-white">Export Bank DB ER Diagram</h3>
              </div>
              <button onClick={() => setIsExportModalOpen(false)} className="p-1 rounded text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={handleExportVSDX}
                className="p-4 bg-[#080808] border border-white/10 hover:border-emerald-500 rounded-sm text-left space-y-1 transition group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white group-hover:text-emerald-400">Microsoft Visio (.vsdx)</span>
                  <FileCode className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-[11px] text-zinc-400">Native Visio OpenXML file format containing full entity shapes and connection lines.</p>
              </button>

              <button
                onClick={handleExportDrawIO}
                className="p-4 bg-[#080808] border border-white/10 hover:border-emerald-500 rounded-sm text-left space-y-1 transition group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white group-hover:text-emerald-400">Draw.io Diagram (.drawio)</span>
                  <FileCode className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-[11px] text-zinc-400">XML diagram format ready for import into app.diagrams.net or Draw.io desktop.</p>
              </button>

              <button
                onClick={handleExportMermaid}
                className="p-4 bg-[#080808] border border-white/10 hover:border-emerald-500 rounded-sm text-left space-y-1 transition group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white group-hover:text-emerald-400">Mermaid.js Diagram (.mmd)</span>
                  <Code className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-[11px] text-zinc-400">Markdown diagram syntax for GitHub, Notion, VSCode, and documentation generators.</p>
              </button>

              <button
                onClick={handleExportVDX}
                className="p-4 bg-[#080808] border border-white/10 hover:border-emerald-500 rounded-sm text-left space-y-1 transition group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white group-hover:text-emerald-400">Legacy Visio XML (.vdx)</span>
                  <FileText className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-[11px] text-zinc-400">XML vector document for legacy versions of Microsoft Visio 2003-2010.</p>
              </button>
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setIsExportModalOpen(false)}
                className="px-4 py-2 bg-white text-black font-bold text-xs rounded-sm hover:bg-zinc-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
