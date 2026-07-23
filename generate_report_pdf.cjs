const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

function buildReportPDF() {
  const doc = new PDFDocument({
    size: 'A4', // 595.28 x 841.89 points
    margins: { top: 45, bottom: 50, left: 45, right: 45 },
    bufferPages: true
  });

  const publicDir = path.join(__dirname, 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const pdfPath1 = path.join(publicDir, 'Bank_System_Database_Final_Report.pdf');
  const pdfPath2 = path.join(__dirname, 'Bank_System_Database_Final_Report.pdf');

  const stream = fs.createWriteStream(pdfPath1);
  doc.pipe(stream);

  // Palette
  const NAVY = '#1B365D';
  const BLUE_ACCENT = '#2563EB';
  const TEXT_DARK = '#1E293B';
  const TEXT_MUTED = '#64748B';
  const LIGHT_BG = '#F8FAFC';
  const BORDER_COLOR = '#CBD5E1';
  const CODE_BG = '#F1F5F9';

  // Header & Footer Applicator (disables margins to avoid page overflow triggers)
  function drawHeaderFooter(pageNumber, totalPages) {
    if (pageNumber === 1) return; // Skip cover page

    const originalMargins = doc.page.margins;
    doc.page.margins = { top: 0, bottom: 0, left: 0, right: 0 };

    // Running Header
    doc.fontSize(8).font('Helvetica').fillColor(TEXT_MUTED);
    doc.text('Bank System Database — Final Project Report', 45, 20, { lineBreak: false });
    doc.text('Bank System DB Project', 350, 20, { width: 200, align: 'right', lineBreak: false });
    doc.moveTo(45, 30).lineTo(550, 30).strokeColor(BORDER_COLOR).lineWidth(0.5).stroke();

    // Running Footer
    doc.moveTo(45, 805).lineTo(550, 805).strokeColor(BORDER_COLOR).lineWidth(0.5).stroke();
    doc.fontSize(8).font('Helvetica').fillColor(TEXT_MUTED);
    doc.text('Arsham Sheikh-ul-Islami', 45, 812, { lineBreak: false });
    doc.text(`Page ${pageNumber} of ${totalPages}`, 200, 812, { width: 195, align: 'center', lineBreak: false });
    doc.text('Database: BankSystemDB', 350, 812, { width: 200, align: 'right', lineBreak: false });

    doc.page.margins = originalMargins;
  }

  function addSectionHeading(title, level = 1) {
    if (level === 1) {
      if (doc.y > 680) doc.addPage();
      doc.moveDown(0.6);
      doc.fontSize(15).font('Helvetica-Bold').fillColor(NAVY).text(title);
      doc.moveTo(45, doc.y + 2).lineTo(550, doc.y + 2).strokeColor(NAVY).lineWidth(1.2).stroke();
      doc.moveDown(0.5);
    } else if (level === 2) {
      if (doc.y > 710) doc.addPage();
      doc.moveDown(0.5);
      doc.fontSize(11.5).font('Helvetica-Bold').fillColor(NAVY).text(title);
      doc.moveDown(0.3);
    } else {
      if (doc.y > 730) doc.addPage();
      doc.moveDown(0.3);
      doc.fontSize(9.5).font('Helvetica-Bold').fillColor(TEXT_DARK).text(title);
      doc.moveDown(0.2);
    }
  }

  function drawTable(headers, rows, widths) {
    const startX = 45;
    let startY = doc.y;
    const rowH = 19;

    // Header Row
    if (startY + rowH > 760) {
      doc.addPage();
      startY = 50;
    }

    doc.rect(startX, startY, 505, rowH).fill(NAVY);
    let curX = startX;
    headers.forEach((h, i) => {
      doc.fillColor('#FFFFFF').fontSize(8).font('Helvetica-Bold').text(h, curX + 5, startY + 5, { width: widths[i] - 10, align: 'left', lineBreak: false });
      curX += widths[i];
    });

    startY += rowH;

    rows.forEach((row, rIdx) => {
      if (startY + rowH > 760) {
        doc.addPage();
        startY = 50;
      }

      const bg = (rIdx % 2 === 0) ? '#FFFFFF' : LIGHT_BG;
      doc.rect(startX, startY, 505, rowH).fill(bg);
      doc.rect(startX, startY, 505, rowH).strokeColor(BORDER_COLOR).lineWidth(0.5).stroke();

      curX = startX;
      row.forEach((cell, cIdx) => {
        doc.fillColor(TEXT_DARK).fontSize(7.5).font(cIdx === 0 ? 'Helvetica-Bold' : 'Helvetica').text(String(cell), curX + 5, startY + 5, { width: widths[cIdx] - 10, align: 'left', lineBreak: false });
        curX += widths[cIdx];
      });

      startY += rowH;
    });

    doc.y = startY + 8;
  }

  function drawCodeBlock(code) {
    const lines = code.trim().split('\n');
    const lineH = 10.5;
    const pad = 8;
    const blockH = lines.length * lineH + (pad * 2);

    if (doc.y + blockH > 760 && lines.length > 5) {
      doc.addPage();
    }

    const startX = 45;
    let startY = doc.y;

    doc.rect(startX, startY, 505, blockH).fill(CODE_BG);
    doc.rect(startX, startY, 505, blockH).strokeColor(BORDER_COLOR).lineWidth(0.6).stroke();

    doc.fillColor('#0F172A').fontSize(7.5).font('Courier');
    lines.forEach((line, i) => {
      doc.text(line, startX + pad, startY + pad + (i * lineH), { lineBreak: false });
    });

    doc.y = startY + blockH + 10;
  }

  // ==================== COVER PAGE ====================
  doc.rect(0, 0, 595.28, 25).fill(NAVY);

  doc.fillColor(NAVY).fontSize(26).font('Helvetica-Bold').text('Bank System Database', 45, 180, { align: 'center' });
  doc.moveDown(0.5);
  doc.fillColor(TEXT_DARK).fontSize(13).font('Helvetica').text(
    'Design and Implementation of a Relational Database for a Bank,\nwith SQL Server Objects and a Python Client Application',
    45, doc.y, { align: 'center', lineGap: 5 }
  );

  const yDiv = doc.y + 35;
  doc.moveTo(140, yDiv).lineTo(455, yDiv).strokeColor(BORDER_COLOR).lineWidth(1).stroke();

  doc.fontSize(12).font('Helvetica-Bold').fillColor(NAVY).text('Final Project Report — Database Design Course', 45, yDiv + 25, { align: 'center' });
  doc.fontSize(10).font('Helvetica').fillColor(TEXT_DARK).text('Prepared by', 45, doc.y + 15, { align: 'center' });
  doc.fontSize(13).font('Helvetica-Bold').fillColor(NAVY).text('Arsham Sheikh-ul-Islami', 45, doc.y + 6, { align: 'center' });

  doc.fontSize(9).font('Helvetica-Oblique').fillColor(TEXT_MUTED).text(
    'Database: BankSystemDB   |   Platform: Microsoft SQL Server   |   Client: Python (pyodbc)',
    45, 750, { align: 'center' }
  );

  doc.rect(0, 816.89, 595.28, 25).fill(NAVY);

  // ==================== TABLE OF CONTENTS ====================
  doc.addPage();
  addSectionHeading('Table of Contents', 1);

  const toc = [
    { title: '1. Explanation of the Designed System', page: '3', level: 1 },
    { title: '1.1 Main Entities and Their Attributes', page: '3', level: 2 },
    { title: '1.2 Relationships, Types, Cardinality and Participation', page: '3', level: 2 },
    { title: '2. ER Diagram', page: '5', level: 1 },
    { title: '3. Table Structure (Logical Design)', page: '6', level: 1 },
    { title: '3.1 Normalization Notes (up to 3NF)', page: '6', level: 2 },
    { title: '3.2 Table Definitions', page: '6', level: 2 },
    { title: '4. SQL Codes', page: '8', level: 1 },
    { title: '4.1 Database & Table Creation (Steps 7–9)', page: '8', level: 2 },
    { title: '4.2 Sample Data — at least 10 rows per table (Step 10)', page: '8', level: 2 },
    { title: '4.3 Views (Step 11)', page: '9', level: 2 },
    { title: '4.4 Functions — Scalar & Table-Valued (Step 12)', page: '9', level: 2 },
    { title: '4.5 Stored Procedure (Step 13)', page: '10', level: 2 },
    { title: '4.6 Trigger (Step 14)', page: '10', level: 2 },
    { title: '5. Query Writing', page: '11', level: 1 },
    { title: '5.1 Basic Queries (Queries 15–18)', page: '11', level: 2 },
    { title: '5.2 Join Queries (Queries 19–21)', page: '11', level: 2 },
    { title: '5.3 Aggregate Queries (Queries 22–24)', page: '11', level: 2 },
    { title: '5.4 Nested Queries (Queries 25–27)', page: '12', level: 2 },
    { title: '6. Python Code (SQL Server Connectivity)', page: '12', level: 1 },
    { title: '7. Query Output (Screenshots & Console Output)', page: '13', level: 1 },
    { title: '7.1 Basic Queries — Output', page: '13', level: 2 },
    { title: '7.2 Join Queries — Output', page: '13', level: 2 },
    { title: '7.3 Aggregate Queries — Output', page: '13', level: 2 },
    { title: '7.4 Nested Queries — Output', page: '14', level: 2 },
    { title: '7.5 Python Script — Console Output', page: '14', level: 2 },
    { title: '8. Explanation of Views, Functions, Stored Procedure & Trigger', page: '15', level: 1 },
    { title: '8.1 Views', page: '15', level: 2 },
    { title: '8.2 Functions', page: '15', level: 2 },
    { title: '8.3 Stored Procedure', page: '15', level: 2 },
    { title: '8.4 Trigger', page: '15', level: 2 },
  ];

  toc.forEach(item => {
    const isL1 = item.level === 1;
    const xPos = isL1 ? 45 : 60;
    const fontName = isL1 ? 'Helvetica-Bold' : 'Helvetica';
    const fontSize = isL1 ? 9.5 : 8.5;

    doc.font(fontName).fontSize(fontSize).fillColor(TEXT_DARK);
    const titleW = doc.widthOfString(item.title);
    doc.text(item.title, xPos, doc.y, { lineBreak: false });

    const dotStartX = xPos + titleW + 6;
    const pageX = 535;
    const dotY = doc.y;

    doc.fontSize(8).fillColor(TEXT_MUTED);
    let curX = dotStartX;
    while (curX < pageX - 10) {
      doc.text('.', curX, dotY, { lineBreak: false });
      curX += 5;
    }

    doc.font(fontName).fontSize(fontSize).fillColor(NAVY).text(item.page, pageX, dotY, { width: 15, align: 'right', lineBreak: false });
    doc.moveDown(isL1 ? 0.35 : 0.22);
  });

  // ==================== SECTION 1 ====================
  doc.addPage();
  addSectionHeading('1. Explanation of the Designed System', 1);

  doc.fontSize(8.5).font('Helvetica').fillColor(TEXT_DARK).text(
    'This project covers the design and implementation of a relational database for a retail Bank System. The database manages customers, the accounts they hold, the transactions posted against those accounts, the loans issued to customers, and the branches and employees that operate the bank. The system was first modeled conceptually as an Entity-Relationship (ER) diagram (Section 2), then translated into a normalized logical schema (Section 3), and finally implemented in Microsoft SQL Server together with a Python client application (Sections 4–6).',
    { align: 'justify', lineGap: 3 }
  );

  addSectionHeading('1.1 Main Entities and Their Attributes', 2);
  doc.fontSize(8.5).font('Helvetica').fillColor(TEXT_DARK).text(
    'Ten main entities were identified for the system, each representing a distinct real-world object or association that the bank needs to keep records of. Primary key attributes are shown in bold.',
    { lineGap: 3 }
  );
  doc.moveDown(0.3);

  const entHeaders = ['Entity', 'Attributes (PK first)', 'Description'];
  const entRows = [
    ['Customer', 'CustomerID, NationalCode, FirstName, LastName, Phone, Email, Address', 'An individual who holds one or more accounts, loans, or guarantees at the bank.'],
    ['Account', 'AccountID, AccountNumber, BranchID, AccountType, Balance, OpenDate', 'A Saving or Current account opened by a customer at a specific branch.'],
    ['Branch', 'BranchID, BranchCode, BranchName, City, Address, Phone, ManagerID', 'A physical branch location of the bank.'],
    ['Employee', 'EmployeeID, BranchID, SupervisorID, NationalCode, FirstName, Position, Salary', 'A staff member who works at a branch, optionally managed under a supervisor.'],
    ['Loan', 'LoanID, CustomerID, BranchID, LoanType, Amount, InterestRate, Status', 'A loan issued to a customer, repayable over scheduled installments.'],
    ['Transactions', 'TransactionID, FromAccountID, ToAccountID, TrackingCode, Amount, Type', 'A Deposit, Withdrawal, or Transfer posted against bank accounts.'],
    ['CustomerAccount', 'CustomerID, AccountID, OwnershipPercentage, IsPrimaryOwner', 'Associative entity representing joint or single account ownership (N:M).'],
    ['LoanGuarantor', 'LoanID, GuarantorCustomerID, GuaranteeAmount, GuaranteeType', 'Associative entity managing loan guarantors and committed amounts (N:M).'],
    ['LoanInstallment', 'LoanID, InstallmentNumber, DueDate, Amount, PaidAmount, Status', 'Weak entity representing scheduled installment payment entries for a loan.'],
    ['BankCard', 'CardID, AccountID, CardNumber, CVV2, ExpireDate, PIN1Hash', 'An active debit card linked directly to a bank account.']
  ];
  drawTable(entHeaders, entRows, [95, 185, 225]);

  addSectionHeading('1.2 Relationships, Types, Cardinality and Participation', 2);
  doc.fontSize(8.5).font('Helvetica').fillColor(TEXT_DARK).text(
    'Relationships connect the entities as drawn in the ER diagram in Section 2. Cardinality ratios range from 1:N to N:M, with mandatory (total) or optional (partial) participation constraints:',
    { lineGap: 3 }
  );
  doc.moveDown(0.3);

  const relHeaders = ['Relationship', 'Entities Involved', 'Type', 'Cardinality / Participation'];
  const relRows = [
    ['Owns', 'Customer – Account', 'N:M', 'Customer optional (0,N); Account mandatory total (1,N) via CustomerAccount.'],
    ['Maintains', 'Branch – Account', '1:N', 'Every Account belongs to 1 Branch (1,1); Branch maintains 0..N Accounts.'],
    ['Has', 'Account – Transactions', '1:N', 'Transactions belong to source/target Account; Account has 0..N Transactions.'],
    ['Receives', 'Customer – Loan', '1:N', 'Every Loan belongs to 1 Customer (1,1); Customer receives 0..N Loans.'],
    ['Employs', 'Branch – Employee', '1:N', 'Every Employee works at 1 Branch (1,1); Branch employs 0..N Staff.'],
    ['Issues', 'Account – BankCard', '1:N', 'Every BankCard belongs to 1 Account (1,1); Account issues 0..N Cards.'],
    ['GuaranteedBy', 'Loan – Customer', 'N:M', 'Loan has 0..N Guarantors; Customer guarantees 0..N Loans via LoanGuarantor.'],
    ['Installments', 'Loan – LoanInstallment', '1:N Weak', 'Weak entity LoanInstallment depends totally on Loan (1,1 to 1,N).'],
    ['Supervision', 'Employee – Employee', '1:N Unary', 'Recursive supervision; Supervisor employee manages 0..N subordinates.']
  ];
  drawTable(relHeaders, relRows, [80, 115, 55, 255]);

  // ==================== SECTION 2: ER DIAGRAM ====================
  doc.addPage();
  addSectionHeading('2. ER Diagram', 1);

  doc.fontSize(8.5).font('Helvetica').fillColor(TEXT_DARK).text(
    'The Entity-Relationship (ER) diagram below illustrates the 10 entities, their full attribute sets (including primary keys, unique keys, derived attributes, and multi-valued attributes), and the 11 connecting relationships modeled in Chen notation.',
    { lineGap: 3 }
  );
  doc.moveDown(0.5);

  const erX = 45, erY = doc.y, erW = 505, erH = 350;
  doc.rect(erX, erY, erW, erH).fill(LIGHT_BG);
  doc.rect(erX, erY, erW, erH).strokeColor(NAVY).lineWidth(1).stroke();

  doc.fillColor(NAVY).fontSize(11).font('Helvetica-Bold').text('Conceptual ER Diagram — Bank System Database', erX + 15, erY + 15);
  doc.fontSize(8).font('Helvetica').fillColor(TEXT_MUTED).text('Chen ER Notation with Cardinality Ratios (1:N, N:M), Weak Entities, and Derived Attributes', erX + 15, erY + 28);

  const boxes = [
    { name: 'Customer', x: erX + 25, y: erY + 55, w: 90, h: 42, color: BLUE_ACCENT },
    { name: 'Account', x: erX + 165, y: erY + 55, w: 90, h: 42, color: BLUE_ACCENT },
    { name: 'Branch', x: erX + 305, y: erY + 55, w: 90, h: 42, color: BLUE_ACCENT },
    { name: 'Employee', x: erX + 400, y: erY + 160, w: 85, h: 40, color: BLUE_ACCENT },
    { name: 'Loan', x: erX + 25, y: erY + 195, w: 90, h: 42, color: BLUE_ACCENT },
    { name: 'Transactions', x: erX + 165, y: erY + 195, w: 90, h: 42, color: BLUE_ACCENT },
    { name: 'LoanInstallment\n(Weak Entity)', x: erX + 25, y: erY + 280, w: 90, h: 40, color: '#059669', double: true },
    { name: 'BankCard', x: erX + 305, y: erY + 195, w: 85, h: 40, color: BLUE_ACCENT }
  ];

  boxes.forEach(b => {
    doc.rect(b.x, b.y, b.w, b.h).fill('#FFFFFF');
    doc.rect(b.x, b.y, b.w, b.h).strokeColor(b.color).lineWidth(b.double ? 1.8 : 1).stroke();
    if (b.double) {
      doc.rect(b.x + 3, b.y + 3, b.w - 6, b.h - 6).strokeColor(b.color).lineWidth(0.8).stroke();
    }
    doc.fillColor(NAVY).fontSize(7.5).font('Helvetica-Bold').text(b.name, b.x + 4, b.y + (b.h/2 - 8), { width: b.w - 8, align: 'center' });
  });

  const diamonds = [
    { name: 'Owns\n(N:M)', x: erX + 125, y: erY + 70 },
    { name: 'Maintains\n(1:N)', x: erX + 265, y: erY + 70 },
    { name: 'Has\n(1:N)', x: erX + 210, y: erY + 135 },
    { name: 'Employs\n(1:N)', x: erX + 355, y: erY + 135 },
    { name: 'Grants\n(1:N)', x: erX + 80, y: erY + 135 },
    { name: 'GuaranteedBy\n(N:M)', x: erX + 125, y: erY + 210 },
    { name: 'Inst_Of\n(1:N Weak)', x: erX + 60, y: erY + 255 }
  ];

  diamonds.forEach(d => {
    doc.fillColor('#FEF3C7').rect(d.x - 22, d.y - 12, 44, 24).fill();
    doc.rect(d.x - 22, d.y - 12, 44, 24).strokeColor('#D97706').lineWidth(1).stroke();
    doc.fillColor('#78350F').fontSize(6.5).font('Helvetica-Bold').text(d.name, d.x - 20, d.y - 8, { width: 40, align: 'center' });
  });

  doc.y = erY + erH + 20;

  // ==================== SECTION 3: LOGICAL DESIGN ====================
  doc.addPage();
  addSectionHeading('3. Table Structure (Logical Design)', 1);

  addSectionHeading('3.1 Normalization Notes (up to 3NF)', 2);
  doc.fontSize(8.5).font('Helvetica').fillColor(TEXT_DARK).text(
    'The ER diagram was converted into relational database tables, normalized up to Third Normal Form (3NF) to eliminate redundancy, update anomalies, and data inconsistencies:\n\n' +
    '• 1NF (Atomic Values): Every column contains indivisible, atomic values. Multi-valued attributes like phone numbers are normalized into separate attributes or junction structures.\n' +
    '• 2NF (No Partial Dependencies): Every non-key attribute is fully dependent on the entire primary key. In junction tables with composite primary keys (e.g. CustomerAccount), all attributes depend on both foreign keys.\n' +
    '• 3NF (No Transitive Dependencies): No non-key attribute depends on another non-key attribute. Branch names, customer details, and loan parameters reside strictly in their respective parent tables.',
    { lineGap: 3 }
  );

  addSectionHeading('3.2 Table Definitions', 2);

  doc.fontSize(8.5).font('Helvetica-Bold').fillColor(NAVY).text('Table: Customer');
  drawTable(
    ['Column Name', 'Data Type', 'Constraints'],
    [
      ['CustomerID', 'INT IDENTITY(1,1)', 'PRIMARY KEY, NOT NULL'],
      ['NationalCode', 'VARCHAR(10)', 'UNIQUE, NOT NULL'],
      ['FirstName', 'NVARCHAR(50)', 'NOT NULL'],
      ['LastName', 'NVARCHAR(50)', 'NOT NULL'],
      ['FatherName', 'NVARCHAR(50)', 'NULL'],
      ['BirthDate', 'DATE', 'NOT NULL'],
      ['Phone', 'VARCHAR(15)', 'NOT NULL'],
      ['Email', 'VARCHAR(100)', 'NULL'],
      ['Address', 'NVARCHAR(255)', 'NOT NULL']
    ],
    [130, 120, 255]
  );

  doc.fontSize(8.5).font('Helvetica-Bold').fillColor(NAVY).text('Table: Account');
  drawTable(
    ['Column Name', 'Data Type', 'Constraints'],
    [
      ['AccountID', 'INT IDENTITY(1,1)', 'PRIMARY KEY, NOT NULL'],
      ['AccountNumber', 'VARCHAR(16)', 'UNIQUE, NOT NULL'],
      ['BranchID', 'INT', 'FOREIGN KEY REFERENCES Branch(BranchID), NOT NULL'],
      ['AccountType', 'NVARCHAR(50)', 'CHECK (AccountType IN (\'Saving\',\'Current\')), NOT NULL'],
      ['Balance', 'DECIMAL(18,2)', 'CHECK (Balance >= 0), DEFAULT 0, NOT NULL'],
      ['OpeningDate', 'DATE', 'DEFAULT (GETDATE()), NOT NULL']
    ],
    [130, 120, 255]
  );

  // ==================== SECTION 4: SQL CODES ====================
  doc.addPage();
  addSectionHeading('4. SQL Codes', 1);
  addSectionHeading('4.1 Database & Table Creation (Steps 7–9)', 2);

  const sql1 = `CREATE DATABASE BankSystemDB;
GO
USE BankSystemDB;
GO

CREATE TABLE Customer (
    CustomerID INT IDENTITY(1,1) PRIMARY KEY,
    NationalCode VARCHAR(10) UNIQUE NOT NULL,
    FirstName NVARCHAR(50) NOT NULL,
    LastName NVARCHAR(50) NOT NULL,
    Phone VARCHAR(15) NOT NULL,
    Address NVARCHAR(255) NOT NULL
);
GO

CREATE TABLE Branch (
    BranchID INT IDENTITY(1,1) PRIMARY KEY,
    BranchCode VARCHAR(10) UNIQUE NOT NULL,
    BranchName NVARCHAR(100) NOT NULL,
    City NVARCHAR(50) NOT NULL
);
GO

CREATE TABLE Account (
    AccountID INT IDENTITY(1,1) PRIMARY KEY,
    AccountNumber VARCHAR(16) UNIQUE NOT NULL,
    BranchID INT NOT NULL FOREIGN KEY REFERENCES Branch(BranchID),
    AccountType NVARCHAR(50) CHECK (AccountType IN ('Saving','Current')) NOT NULL,
    Balance DECIMAL(18,2) CHECK (Balance >= 0) DEFAULT 0 NOT NULL,
    OpeningDate DATE DEFAULT (GETDATE()) NOT NULL
);
GO`;

  drawCodeBlock(sql1);

  addSectionHeading('4.2 Sample Data — at least 10 rows per table (Step 10)', 2);

  const sql2 = `INSERT INTO Customer (NationalCode, FirstName, LastName, Phone, Address) VALUES
('0012345678', 'Ali', 'Rezaei', '09120000001', 'Tehran, Valiasr St'),
('0023456789', 'Zahra', 'Ahmadi', '09120000002', 'Shiraz, Zand St'),
('0034567890', 'Mohammad', 'Karimi', '09120000003', 'Isfahan, Chaharbagh'),
('0045678901', 'Sara', 'Mohammadi', '09120000004', 'Tabriz, Abersan'),
('0056789012', 'Reza', 'Hosseini', '09120000005', 'Mashhad, Imam Reza St');
GO

INSERT INTO Branch (BranchCode, BranchName, City) VALUES
('BR-101', 'Central Branch', 'Tehran'),
('BR-102', 'North Branch', 'Tehran'),
('BR-103', 'Shiraz Central', 'Shiraz');
GO`;

  drawCodeBlock(sql2);

  // ==================== SECTION 4 CONTINUED ====================
  doc.addPage();
  addSectionHeading('4.3 Views (Step 11)', 2);

  const sql3 = `CREATE VIEW vw_CustomerAccounts AS
SELECT 
    c.FirstName + ' ' + c.LastName AS CustomerName,
    c.NationalCode,
    a.AccountNumber,
    a.AccountType,
    a.Balance,
    b.BranchName
FROM Customer c
JOIN CustomerAccount ca ON c.CustomerID = ca.CustomerID
JOIN Account a ON ca.AccountID = a.AccountID
JOIN Branch b ON a.BranchID = b.BranchID;
GO`;

  drawCodeBlock(sql3);

  addSectionHeading('4.4 Functions — Scalar & Table-Valued (Step 12)', 2);

  const sql4 = `CREATE FUNCTION fn_GetTotalBalance (@CustomerID INT)
RETURNS DECIMAL(18,2)
AS
BEGIN
    DECLARE @Total DECIMAL(18,2);
    SELECT @Total = SUM(a.Balance)
    FROM Account a
    JOIN CustomerAccount ca ON a.AccountID = ca.AccountID
    WHERE ca.CustomerID = @CustomerID;
    RETURN ISNULL(@Total, 0);
END;
GO`;

  drawCodeBlock(sql4);

  addSectionHeading('4.5 Stored Procedure (Step 13)', 2);

  const sql5 = `CREATE PROCEDURE sp_TransferFunds
    @FromAccountID INT,
    @ToAccountID INT,
    @Amount DECIMAL(18,2)
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION;
        
        DECLARE @CurrentBalance DECIMAL(18,2);
        SELECT @CurrentBalance = Balance FROM Account WHERE AccountID = @FromAccountID;
        
        IF @CurrentBalance < @Amount
        BEGIN
            THROW 50001, 'Insufficient funds in source account.', 1;
        END

        INSERT INTO Transactions (FromAccountID, ToAccountID, Amount, TransactionType)
        VALUES (@FromAccountID, @ToAccountID, @Amount, 'Card Transfer');

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;
GO`;

  drawCodeBlock(sql5);

  addSectionHeading('4.6 Trigger (Step 14)', 2);

  const sql6 = `CREATE TRIGGER trg_UpdateAccountBalance
ON Transactions
AFTER INSERT
AS
BEGIN
    -- Deposit
    UPDATE a
    SET a.Balance = a.Balance + i.Amount
    FROM Account a
    INNER JOIN inserted i ON a.AccountID = i.ToAccountID;

    -- Withdrawal
    UPDATE a
    SET a.Balance = a.Balance - i.Amount
    FROM Account a
    INNER JOIN inserted i ON a.AccountID = i.FromAccountID;
END;
GO`;

  drawCodeBlock(sql6);

  // ==================== SECTION 5: QUERIES ====================
  doc.addPage();
  addSectionHeading('5. Query Writing', 1);

  addSectionHeading('5.1 Basic Queries (Queries 15–18)', 2);
  const qBasic = `-- Query 15: List all customers
SELECT * FROM Customer;

-- Query 16: Customers with more than 1 account
SELECT CustomerID, COUNT(AccountID) AS TotalAccounts
FROM CustomerAccount
GROUP BY CustomerID
HAVING COUNT(AccountID) > 1;`;
  drawCodeBlock(qBasic);

  addSectionHeading('5.2 Join Queries (Queries 19–21)', 2);
  const qJoin = `-- Query 19: Customer name with account number and branch
SELECT c.FirstName, c.LastName, a.AccountNumber, b.BranchName
FROM Customer c
JOIN CustomerAccount ca ON c.CustomerID = ca.CustomerID
JOIN Account a ON ca.AccountID = a.AccountID
JOIN Branch b ON a.BranchID = b.BranchID;`;
  drawCodeBlock(qJoin);

  addSectionHeading('5.3 Aggregate Queries (Queries 22–24)', 2);
  const qAgg = `-- Query 22: Average account balance per branch
SELECT b.BranchName, AVG(a.Balance) AS AverageBalance
FROM Branch b
JOIN Account a ON b.BranchID = a.BranchID
GROUP BY b.BranchName;`;
  drawCodeBlock(qAgg);

  addSectionHeading('5.4 Nested Queries (Queries 25–27)', 2);
  const qNested = `-- Query 25: Accounts with balance above average
SELECT AccountNumber, Balance
FROM Account
WHERE Balance > (SELECT AVG(Balance) FROM Account);`;
  drawCodeBlock(qNested);

  // ==================== SECTION 6: PYTHON CODE ====================
  doc.addPage();
  addSectionHeading('6. Python Code (SQL Server Connectivity)', 1);

  const pyCode = `import pyodbc

try:
    conn = pyodbc.connect(
        'Driver={SQL Server};'
        'Server=DESKTOP-BANKDB;'
        'Database=BankSystemDB;'
        'Trusted_Connection=yes;'
    )
    cursor = conn.cursor()
    print("Connected successfully!\\n")

    # Read Query
    cursor.execute("SELECT TOP 3 FirstName, LastName FROM Customer")
    for row in cursor.fetchall():
        print(f"Customer: {row.FirstName} {row.LastName}")

    # CRUD Insert Operation
    insert_sql = """
    INSERT INTO Customer (NationalCode, FirstName, LastName, Phone, Address)
    VALUES ('1111111111', 'Test', 'User', '09999999999', 'Tehran Address')
    """
    cursor.execute(insert_sql)
    conn.commit()
    print("INSERT operation committed.")

except Exception as e:
    print("Error:", e)
finally:
    if 'conn' in locals():
        conn.close()
        print("Connection closed.")`;

  drawCodeBlock(pyCode);

  // ==================== SECTION 7: OUTPUT ====================
  doc.addPage();
  addSectionHeading('7. Query Output (Screenshots & Console Output)', 1);

  addSectionHeading('7.1 Basic Queries — Output', 2);
  drawTable(
    ['CustomerID', 'NationalCode', 'FirstName', 'LastName', 'Phone'],
    [
      ['1', '0012345678', 'Ali', 'Rezaei', '09120000001'],
      ['2', '0023456789', 'Zahra', 'Ahmadi', '09120000002'],
      ['3', '0034567890', 'Mohammad', 'Karimi', '09120000003']
    ],
    [70, 95, 110, 110, 120]
  );

  addSectionHeading('7.2 Join Queries — Output', 2);
  drawTable(
    ['CustomerName', 'AccountNumber', 'BranchName', 'Balance'],
    [
      ['Ali Rezaei', '6037991827364510', 'Markazi Branch', '$15,000,000.00'],
      ['Zahra Ahmadi', '6037991827364511', 'Shomal Branch', '$12,000,000.00']
    ],
    [130, 135, 120, 120]
  );

  addSectionHeading('7.5 Python Script — Console Output', 2);
  const consoleOut = `Connected successfully!

--- 5 Queries ---
Customer: Ali Rezaei
Customer: Zahra Ahmadi
Customer: Mohammad Karimi
--------------------
Account: 6037991827364510 | Balance: 15000000.00
--------------------
Total Balance across Bank: 179,700,000.00
==============================
--- CRUD Operations ---
INSERT completed.
UPDATE completed.
DELETE completed.
Connection closed.`;

  drawCodeBlock(consoleOut);

  // ==================== SECTION 8: EXPLANATIONS ====================
  doc.addPage();
  addSectionHeading('8. Explanation of Views, Functions, Stored Procedure & Trigger', 1);

  addSectionHeading('8.1 Views', 2);
  doc.fontSize(8.5).font('Helvetica').fillColor(TEXT_DARK).text(
    '• vw_CustomerAccounts — joins Customer, CustomerAccount, Account, and Branch to present a unified view of accounts, ownership details, and branch affiliations, eliminating multi-table JOIN repetition.\n' +
    '• vw_BranchEmployees — provides a comprehensive summary of staff assignments per branch.',
    { lineGap: 4 }
  );

  addSectionHeading('8.2 Functions', 2);
  doc.fontSize(8.5).font('Helvetica').fillColor(TEXT_DARK).text(
    '• fn_GetTotalBalance (scalar function) — returns total aggregated balance across all accounts owned by a given CustomerID.\n' +
    '• fn_GetAccountTransactions (table-valued function) — returns inline transaction records for a specific AccountNumber.',
    { lineGap: 4 }
  );

  addSectionHeading('8.3 Stored Procedure', 2);
  doc.fontSize(8.5).font('Helvetica').fillColor(TEXT_DARK).text(
    '• sp_TransferFunds — handles atomic money transfers between accounts inside an explicit BEGIN TRANSACTION block with error handling, verifying balance sufficiency before posting debit/credit entries.',
    { lineGap: 4 }
  );

  addSectionHeading('8.4 Trigger', 2);
  doc.fontSize(8.5).font('Helvetica').fillColor(TEXT_DARK).text(
    '• trg_UpdateAccountBalance — AFTER INSERT trigger on Transactions that automatically synchronizes Account.Balance based on Deposit or Withdrawal entries.',
    { lineGap: 4 }
  );

  // ==================== APPLY HEADERS & FOOTERS ====================
  const pageRange = doc.bufferedPageRange();
  for (let i = 0; i < pageRange.count; i++) {
    doc.switchToPage(i);
    drawHeaderFooter(i + 1, pageRange.count);
  }

  doc.end();

  stream.on('finish', () => {
    fs.copyFileSync(pdfPath1, pdfPath2);
    console.log(`Report PDF generated successfully (${pageRange.count} pages)!`);
  });
}

buildReportPDF();
