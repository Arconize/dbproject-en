import React, { useState, useRef } from 'react';
import { Download, ZoomIn, ZoomOut, RotateCcw, FileCode, Code, FileText, Database, Eye, Check, Copy, Layers } from 'lucide-react';
import JSZip from 'jszip';
import { fullTSQLScript } from '../data/bankDatabase';

interface ERDiagramCanvasProps {
  onSelectEntity?: (entityId: string) => void;
}

export const ERDiagramCanvas: React.FC<ERDiagramCanvasProps> = ({ onSelectEntity }) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [diagramNotation, setDiagramNotation] = useState<'chen' | 'crowsfoot' | 'minmax'>('chen');
  const [showAttributes, setShowAttributes] = useState<boolean>(true);
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement>(null);

  // Helper to trigger browser download
  const downloadFile = (content: Blob | string, filename: string, mimeType: string) => {
    const blob = content instanceof Blob ? content : new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  // 1. Export Vector SVG File
  const handleExportSVG = () => {
    if (!svgRef.current) return;
    const svgData = svgRef.current.outerHTML;
    const fullSvg = `<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n${svgData}`;
    downloadFile(fullSvg, 'BankDB_ER_Diagram.svg', 'image/svg+xml');
  };

  // 2. Export Draw.io XML (.drawio)
  const handleExportDrawIO = () => {
    const drawIoXML = `<mxfile host="app.diagrams.net">
  <diagram id="BankDB_ERD" name="Bank System Database ERD">
    <mxGraphModel dx="2200" dy="1400" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="2200" pageHeight="1400" background="#080808" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        
        <!-- Entities -->
        <mxCell id="cust" value="Customer&#10;PK: CustomerID" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=2;fontColor=#ffffff;fontStyle=1;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="230" y="507" width="180" height="85" as="geometry" />
        </mxCell>
        <mxCell id="acc" value="Account&#10;PK: AccountID" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=2;fontColor=#ffffff;fontStyle=1;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="1060" y="507" width="180" height="85" as="geometry" />
        </mxCell>
        <mxCell id="branch" value="Branch&#10;PK: BranchID" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=2;fontColor=#ffffff;fontStyle=1;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="1810" y="507" width="180" height="85" as="geometry" />
        </mxCell>
        <mxCell id="emp" value="Employee&#10;PK: EmployeeID" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=2;fontColor=#ffffff;fontStyle=1;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="1810" y="1007" width="180" height="85" as="geometry" />
        </mxCell>
        <mxCell id="loan" value="Loan&#10;PK: LoanID" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=2;fontColor=#ffffff;fontStyle=1;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="230" y="1007" width="180" height="85" as="geometry" />
        </mxCell>
        <mxCell id="inst" value="LoanInstallment&#10;(Weak Entity)" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=4;fontColor=#ffffff;fontStyle=1;fontSize=13;" vertex="1" parent="1">
          <mxGeometry x="1060" y="1007" width="180" height="85" as="geometry" />
        </mxCell>
        <mxCell id="tx" value="Transactions&#10;PK: TransactionID" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=2;fontColor=#ffffff;fontStyle=1;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="660" y="117" width="180" height="85" as="geometry" />
        </mxCell>
        <mxCell id="card" value="BankCard&#10;PK: CardID" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=2;fontColor=#ffffff;fontStyle=1;fontSize=14;" vertex="1" parent="1">
          <mxGeometry x="1510" y="117" width="180" height="85" as="geometry" />
        </mxCell>

        <!-- Relationship Diamonds -->
        <mxCell id="rel_owns" value="Owns&#10;(N:M)" style="rhombus;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#f59e0b;strokeWidth=2;fontColor=#ffffff;fontSize=12;" vertex="1" parent="1">
          <mxGeometry x="680" y="520" width="110" height="60" as="geometry" />
        </mxCell>
        <mxCell id="rel_maintains" value="Maintains&#10;(1:N)" style="rhombus;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=2;fontColor=#ffffff;fontSize=12;" vertex="1" parent="1">
          <mxGeometry x="1470" y="520" width="110" height="60" as="geometry" />
        </mxCell>
        <mxCell id="rel_employs" value="Employs&#10;(1:N)" style="rhombus;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=2;fontColor=#ffffff;fontSize=12;" vertex="1" parent="1">
          <mxGeometry x="1845" y="770" width="110" height="60" as="geometry" />
        </mxCell>
        <mxCell id="rel_schedules" value="Schedules&#10;(1:N Weak)" style="rhombus;whiteSpace=wrap;html=1;fillColor=#18181b;strokeColor=#10b981;strokeWidth=4;fontColor=#ffffff;fontSize=12;" vertex="1" parent="1">
          <mxGeometry x="680" y="1020" width="110" height="60" as="geometry" />
        </mxCell>

        <!-- Connectors -->
        <mxCell id="e1" edge="1" parent="1" source="cust" target="rel_owns" style="endArrow=none;html=1;strokeColor=#10b981;strokeWidth=2;">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e2" edge="1" parent="1" source="rel_owns" target="acc" style="endArrow=none;html=1;strokeColor=#10b981;strokeWidth=2;">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`;
    downloadFile(drawIoXML, 'BankDB_ER_Diagram.drawio', 'application/xml');
  };

  // 3. Export MS Visio VSDX File
  const handleExportVSDX = async () => {
    try {
      const zip = new JSZip();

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

      zip.file(
        '_rels/.rels',
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.microsoft.com/visio/2010/relationships/document" Target="visio/document.xml"/>
</Relationships>`
      );

      zip.file(
        'visio/document.xml',
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<VisioDocument xmlns="http://schemas.microsoft.com/office/visio/2012/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <Pages>
    <Page ID="0" Name="BankDB_ERD" NameU="BankDB_ERD">
      <Rel r:id="rId1"/>
    </Page>
  </Pages>
</VisioDocument>`
      );

      zip.file(
        'visio/_rels/document.xml.rels',
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.microsoft.com/visio/2010/relationships/pages" Target="pages/pages.xml"/>
  <Relationship Id="rId2" Type="http://schemas.microsoft.com/visio/2010/relationships/windows" Target="windows.xml"/>
</Relationships>`
      );

      zip.file(
        'visio/pages/pages.xml',
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Pages xmlns="http://schemas.microsoft.com/office/visio/2012/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <Page ID="0" Name="BankDB_ERD" NameU="BankDB_ERD">
    <PageSheet>
      <Cell N="PageWidth" V="24.0" U="IN"/>
      <Cell N="PageHeight" V="16.0" U="IN"/>
    </PageSheet>
    <Rel r:id="rId1"/>
  </Page>
</Pages>`
      );

      zip.file(
        'visio/pages/_rels/pages.xml.rels',
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.microsoft.com/visio/2010/relationships/page" Target="page1.xml"/>
</Relationships>`
      );

      const buildShape = (id: number, name: string, x: number, y: number, w: number, h: number, text: string) => {
        const textEscaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '&#10;');
        return `    <Shape ID="${id}" Name="${name}" NameU="${name}" Type="Shape">
      <Cell N="PinX" V="${x}" U="IN"/>
      <Cell N="PinY" V="${y}" U="IN"/>
      <Cell N="Width" V="${w}" U="IN"/>
      <Cell N="Height" V="${h}" U="IN"/>
      <Cell N="LineColor" V="#10b981"/>
      <Cell N="FillForegnd" V="#18181b"/>
      <Text>${textEscaped}</Text>
    </Shape>`;
      };

      zip.file(
        'visio/pages/page1.xml',
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<PageContents xmlns="http://schemas.microsoft.com/office/visio/2012/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <Shapes>
${buildShape(1, "Customer", 3.2, 9.5, 2.8, 1.5, "Customer\nPK: CustomerID\nNationalCode, FirstName, LastName, Phone, Age")}
${buildShape(2, "Account", 11.5, 9.5, 2.8, 1.5, "Account\nPK: AccountID\nAccountNumber, Balance, AccountType, OpeningDate")}
${buildShape(3, "Branch", 19.0, 9.5, 2.8, 1.5, "Branch\nPK: BranchID\nBranchCode, BranchName, City, TotalAccounts")}
${buildShape(4, "Employee", 19.0, 4.5, 2.8, 1.5, "Employee\nPK: EmployeeID\nPosition, Salary, BranchID, SupervisorID")}
${buildShape(5, "Loan", 3.2, 4.5, 2.8, 1.5, "Loan\nPK: LoanID\nLoanType, Amount, InterestRate, StartDate")}
${buildShape(6, "LoanInstallment", 11.5, 4.5, 2.8, 1.5, "LoanInstallment (Weak Entity)\nPartial Key: InstallmentNumber\nDueDate, Amount, Status")}
${buildShape(7, "Transactions", 7.5, 13.5, 2.8, 1.5, "Transactions\nPK: TransactionID\nTrackingCode, Amount, TransactionDate, TransactionType")}
${buildShape(8, "BankCard", 16.0, 13.5, 2.8, 1.5, "BankCard\nPK: CardID\nCardNumber, CVV2, ExpirationDate, PinCode")}
  </Shapes>
</PageContents>`
      );

      zip.file(
        'visio/windows.xml',
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Windows xmlns="http://schemas.microsoft.com/office/visio/2012/main">
  <Window ID="0" WindowType="Drawing" WindowState="1073741824"/>
</Windows>`
      );

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      downloadFile(zipBlob, 'BankDB_ER_Diagram_Visio.vsdx', 'application/vnd.ms-visio.drawing');
    } catch (err) {
      console.error('VSDX export failed:', err);
    }
  };

  // 4. Export Legacy Visio VDX
  const handleExportVDX = () => {
    const vdxXML = `<?xml version='1.0' encoding='utf-8' ?>
<VisioDocument xmlns='http://schemas.microsoft.com/visio/2003/core'>
  <Pages>
    <Page ID='0' Name='BankDB ERD'>
      <Shapes>
        <Shape ID='1' Name='Customer' Type='Shape'><Text>Customer (PK: CustomerID)</Text></Shape>
        <Shape ID='2' Name='Account' Type='Shape'><Text>Account (PK: AccountID)</Text></Shape>
        <Shape ID='3' Name='Branch' Type='Shape'><Text>Branch (PK: BranchID)</Text></Shape>
        <Shape ID='4' Name='Employee' Type='Shape'><Text>Employee (PK: EmployeeID)</Text></Shape>
        <Shape ID='5' Name='Loan' Type='Shape'><Text>Loan (PK: LoanID)</Text></Shape>
        <Shape ID='6' Name='LoanInstallment' Type='Shape'><Text>LoanInstallment (Weak Entity)</Text></Shape>
        <Shape ID='7' Name='Transactions' Type='Shape'><Text>Transactions (PK: TransactionID)</Text></Shape>
        <Shape ID='8' Name='BankCard' Type='Shape'><Text>BankCard (PK: CardID)</Text></Shape>
      </Shapes>
    </Page>
  </Pages>
</VisioDocument>`;
    downloadFile(vdxXML, 'BankDB_ER_Diagram.vdx', 'application/vnd.visio');
  };

  // 5. Download DDL SQL Script
  const handleDownloadDDL = () => {
    downloadFile(fullTSQLScript, 'BankDB_DDL.sql', 'text/plain');
  };

  // Copy DDL Script to clipboard
  const handleCopyDDL = () => {
    navigator.clipboard.writeText(fullTSQLScript);
    setCopiedFormat('sql');
    setTimeout(() => setCopiedFormat(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Canvas Top Controls Toolbar */}
      <div className="bg-[#111111] border border-white/10 rounded-sm p-4 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <span className="text-xs text-zinc-400 font-semibold uppercase tracking-wider flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-emerald-400" />
            <span>Notation Style:</span>
          </span>

          <div className="flex items-center gap-1.5 bg-[#080808] p-1 rounded-sm border border-white/10">
            <button
              onClick={() => setDiagramNotation('chen')}
              className={`px-3 py-1.5 rounded-sm text-xs transition font-semibold ${
                diagramNotation === 'chen'
                  ? 'bg-white text-black font-bold shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Chen Notation (Diamonds & Ovals)
            </button>
            <button
              onClick={() => setDiagramNotation('crowsfoot')}
              className={`px-3 py-1.5 rounded-sm text-xs transition font-semibold ${
                diagramNotation === 'crowsfoot'
                  ? 'bg-white text-black font-bold shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Crow's Foot Notation (1:N)
            </button>
            <button
              onClick={() => setDiagramNotation('minmax')}
              className={`px-3 py-1.5 rounded-sm text-xs transition font-semibold ${
                diagramNotation === 'minmax'
                  ? 'bg-white text-black font-bold shadow'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Min-Max Notation (0,N)
            </button>
          </div>
        </div>

        {/* Display options & Zoom */}
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showAttributes}
              onChange={(e) => setShowAttributes(e.target.checked)}
              className="rounded-sm border-white/20 text-emerald-500 focus:ring-0 bg-[#080808]"
            />
            <span>Show Attribute Ovals</span>
          </label>

          <div className="flex items-center gap-1 bg-[#080808] p-1 rounded-sm border border-white/10">
            <button
              onClick={() => setZoomLevel((z) => Math.max(0.5, z - 0.1))}
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded-sm transition"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono text-emerald-400 px-2 font-bold">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(1.6, z + 0.1))}
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded-sm transition"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoomLevel(1)}
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded-sm transition border-l border-white/10 ml-1 pl-2"
              title="Reset Zoom"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={handleExportSVG}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-wider rounded-sm shadow transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>SVG File</span>
          </button>
        </div>
      </div>

      {/* Main SVG Graph Canvas */}
      <div className="relative bg-[#080808] border border-white/10 rounded-sm p-4 overflow-auto shadow-2xl min-h-[650px] flex justify-center">
        <div style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'top center', transition: 'transform 0.2s ease-out' }}>
          <svg
            ref={svgRef}
            id="er-diagram-svg"
            width="2200"
            height="1400"
            viewBox="0 0 2200 1400"
            className="bg-[#080808] font-sans select-none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Grid pattern background */}
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" />
            </pattern>
            <rect width="2200" height="1400" fill="url(#grid)" />

            {/* Title / Watermark Header */}
            <g transform="translate(40, 50)">
              <text x="0" y="0" fill="#10b981" fontSize="16" fontWeight="bold" letterSpacing="2">FULL BANKING SYSTEM ER DIAGRAM</text>
              <text x="0" y="20" fill="#71717a" fontSize="12" fontFamily="monospace">Complete Conceptual Database Model • 8 Entities • 10 Relationships • Pure English Notation</text>
            </g>

            {/* ==========================================
                CONNECTOR LINES (EDGES)
               ========================================== */}
            <g id="connectors">
              {/* Transactions ◄-- Has (1:N) --► Account */}
              <line x1="750" y1="160" x2="950" y2="320" stroke="#10b981" strokeWidth="2" />
              <line x1="950" y1="320" x2="1150" y2="550" stroke="#10b981" strokeWidth="2" />

              {/* BankCard ◄-- Issues (1:N) --► Account */}
              <line x1="1600" y1="160" x2="1375" y2="320" stroke="#10b981" strokeWidth="2" />
              <line x1="1375" y1="320" x2="1150" y2="550" stroke="#10b981" strokeWidth="2" />

              {/* Customer ◄-- Owns (M:N) --► Account */}
              {/* Double line on Account side representing total participation */}
              <line x1="320" y1="550" x2="735" y2="550" stroke="#f59e0b" strokeWidth="2" />
              <line x1="735" y1="546" x2="1150" y2="546" stroke="#10b981" strokeWidth="2" />
              <line x1="735" y1="554" x2="1150" y2="554" stroke="#10b981" strokeWidth="2" />

              {/* Account ◄-- Maintains (N:1) --► Branch */}
              <line x1="1150" y1="550" x2="1525" y2="550" stroke="#10b981" strokeWidth="2" />
              <line x1="1525" y1="550" x2="1900" y2="550" stroke="#10b981" strokeWidth="2" />

              {/* Customer ◄-- Receives (1:N) --► Loan */}
              <line x1="320" y1="550" x2="320" y2="800" stroke="#10b981" strokeWidth="2" />
              <line x1="320" y1="800" x2="320" y2="1050" stroke="#10b981" strokeWidth="2" />

              {/* Customer ◄-- Guarantees (M:N) --► Loan (Wide Arc Left) */}
              <path d="M 320 550 C 120 620, 120 980, 320 1050" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 3" />

              {/* Branch ◄-- Employs (1:N) --► Employee */}
              <line x1="1900" y1="550" x2="1900" y2="800" stroke="#10b981" strokeWidth="2" />
              <line x1="1900" y1="800" x2="1900" y2="1050" stroke="#10b981" strokeWidth="2" />

              {/* Branch ◄-- Grants (1:N) --► Loan */}
              <line x1="1900" y1="550" x2="1150" y2="780" stroke="#10b981" strokeWidth="2" />
              <line x1="1150" y1="780" x2="320" y2="1050" stroke="#10b981" strokeWidth="2" />

              {/* Loan ◄-- Schedules (1:N Weak Identifying) --► LoanInstallment */}
              <line x1="320" y1="1050" x2="735" y2="1050" stroke="#10b981" strokeWidth="3" />
              <line x1="735" y1="1046" x2="1150" y2="1046" stroke="#10b981" strokeWidth="2" />
              <line x1="735" y1="1054" x2="1150" y2="1054" stroke="#10b981" strokeWidth="2" />

              {/* Employee Recursive Supervises Loop */}
              <path
                d="M 1990 1030 C 2140 1030, 2140 1120, 1990 1080"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="4 4"
              />

              {/* Attribute connecting lines */}
              {showAttributes && (
                <g stroke="#ffffff" strokeWidth="1" opacity="0.35">
                  {/* Transactions Attributes */}
                  <line x1="750" y1="160" x2="520" y2="70" />
                  <line x1="750" y1="160" x2="670" y2="50" />
                  <line x1="750" y1="160" x2="830" y2="50" />
                  <line x1="750" y1="160" x2="970" y2="70" />
                  <line x1="750" y1="160" x2="980" y2="160" />

                  {/* BankCard Attributes */}
                  <line x1="1600" y1="160" x2="1380" y2="70" />
                  <line x1="1600" y1="160" x2="1530" y2="50" />
                  <line x1="1600" y1="160" x2="1680" y2="50" />
                  <line x1="1600" y1="160" x2="1820" y2="70" />
                  <line x1="1600" y1="160" x2="1830" y2="160" />

                  {/* Customer Attributes */}
                  <line x1="320" y1="550" x2="110" y2="420" />
                  <line x1="320" y1="550" x2="260" y2="400" />
                  <line x1="320" y1="550" x2="410" y2="410" />
                  <line x1="320" y1="550" x2="420" y2="470" />
                  <line x1="320" y1="550" x2="100" y2="660" />
                  <line x1="320" y1="550" x2="250" y2="680" />

                  {/* Account Attributes */}
                  <line x1="1150" y1="550" x2="970" y2="420" />
                  <line x1="1150" y1="550" x2="1150" y2="400" />
                  <line x1="1150" y1="550" x2="1310" y2="420" />
                  <line x1="1150" y1="550" x2="970" y2="680" />
                  <line x1="1150" y1="550" x2="1310" y2="680" />

                  {/* Branch Attributes */}
                  <line x1="1900" y1="550" x2="1740" y2="420" />
                  <line x1="1900" y1="550" x2="1900" y2="400" />
                  <line x1="1900" y1="550" x2="2060" y2="420" />
                  <line x1="1900" y1="550" x2="1740" y2="680" />
                  <line x1="1900" y1="550" x2="2060" y2="680" />

                  {/* Loan Attributes */}
                  <line x1="320" y1="1050" x2="110" y2="950" />
                  <line x1="320" y1="1050" x2="250" y2="930" />
                  <line x1="320" y1="1050" x2="400" y2="940" />
                  <line x1="320" y1="1050" x2="110" y2="1170" />
                  <line x1="320" y1="1050" x2="250" y2="1180" />

                  {/* LoanInstallment Attributes */}
                  <line x1="1150" y1="1050" x2="970" y2="1170" />
                  <line x1="1150" y1="1050" x2="1150" y2="1180" />
                  <line x1="1150" y1="1050" x2="1310" y2="1170" />
                  <line x1="1150" y1="1050" x2="1320" y2="1050" />

                  {/* Employee Attributes */}
                  <line x1="1900" y1="1050" x2="1740" y2="1170" />
                  <line x1="1900" y1="1050" x2="1900" y2="1180" />
                  <line x1="1900" y1="1050" x2="2060" y2="1170" />
                  <line x1="1900" y1="1050" x2="2070" y2="1050" />

                  {/* Relationship Attributes (Owns) */}
                  <line x1="735" y1="550" x2="735" y2="450" />
                  <line x1="735" y1="550" x2="735" y2="650" />

                  {/* Relationship Attributes (Guarantees) */}
                  <line x1="160" y1="800" x2="90" y2="890" />
                  <line x1="160" y1="800" x2="230" y2="890" />
                </g>
              )}
            </g>

            {/* ==========================================
                RELATIONSHIP DIAMONDS
               ========================================== */}
            <g id="relationships">
              {/* Has (Transactions ◄► Account) */}
              <g transform="translate(950, 320)" className="cursor-pointer">
                <polygon points="0,-30 55,0 0,30 -55,0" fill="#080808" stroke="#10b981" strokeWidth="2" />
                <text x="0" y="-3" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Has</text>
                <text x="0" y="12" fill="#10b981" fontSize="10" fontFamily="monospace" textAnchor="middle">Source Acc</text>
                {diagramNotation === 'chen' && (
                  <>
                    <text x="-38" y="-12" fill="#10b981" fontSize="11" fontWeight="bold">N</text>
                    <text x="38" y="-12" fill="#10b981" fontSize="11" fontWeight="bold">1</text>
                  </>
                )}
                {diagramNotation === 'minmax' && (
                  <>
                    <text x="-48" y="15" fill="#34d399" fontSize="10" fontFamily="monospace">(1,1)</text>
                    <text x="30" y="15" fill="#34d399" fontSize="10" fontFamily="monospace">(0,N)</text>
                  </>
                )}
              </g>

              {/* Issues (BankCard ◄► Account) */}
              <g transform="translate(1375, 320)" className="cursor-pointer">
                <polygon points="0,-30 55,0 0,30 -55,0" fill="#080808" stroke="#10b981" strokeWidth="2" />
                <text x="0" y="-3" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Issues</text>
                <text x="0" y="12" fill="#10b981" fontSize="10" fontFamily="monospace" textAnchor="middle">Card Issue</text>
                {diagramNotation === 'chen' && (
                  <>
                    <text x="38" y="-12" fill="#10b981" fontSize="11" fontWeight="bold">N</text>
                    <text x="-38" y="-12" fill="#10b981" fontSize="11" fontWeight="bold">1</text>
                  </>
                )}
                {diagramNotation === 'minmax' && (
                  <>
                    <text x="30" y="15" fill="#34d399" fontSize="10" fontFamily="monospace">(0,N)</text>
                    <text x="-48" y="15" fill="#34d399" fontSize="10" fontFamily="monospace">(1,1)</text>
                  </>
                )}
              </g>

              {/* Owns (Customer ◄► Account) */}
              <g transform="translate(735, 550)" className="cursor-pointer">
                <polygon points="0,-35 65,0 0,35 -65,0" fill="#080808" stroke="#f59e0b" strokeWidth="2.5" />
                <text x="0" y="-4" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle">Owns</text>
                <text x="0" y="14" fill="#f59e0b" fontSize="10" fontFamily="monospace" textAnchor="middle">Account Ownership</text>
                {diagramNotation === 'chen' && (
                  <>
                    <text x="-45" y="-14" fill="#f59e0b" fontSize="12" fontWeight="bold">M</text>
                    <text x="45" y="-14" fill="#10b981" fontSize="12" fontWeight="bold">N</text>
                  </>
                )}
                {diagramNotation === 'minmax' && (
                  <>
                    <text x="-55" y="18" fill="#fbbf24" fontSize="10" fontFamily="monospace">(1,N)</text>
                    <text x="35" y="18" fill="#fbbf24" fontSize="10" fontFamily="monospace">(1,N)</text>
                  </>
                )}
              </g>

              {/* Maintains (Account ◄► Branch) */}
              <g transform="translate(1525, 550)" className="cursor-pointer">
                <polygon points="0,-32 60,0 0,32 -60,0" fill="#080808" stroke="#10b981" strokeWidth="2" />
                <text x="0" y="-3" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Maintains</text>
                <text x="0" y="13" fill="#10b981" fontSize="10" fontFamily="monospace" textAnchor="middle">Branch Servicing</text>
                {diagramNotation === 'chen' && (
                  <>
                    <text x="-42" y="-12" fill="#10b981" fontSize="11" fontWeight="bold">N</text>
                    <text x="42" y="-12" fill="#10b981" fontSize="11" fontWeight="bold">1</text>
                  </>
                )}
                {diagramNotation === 'minmax' && (
                  <>
                    <text x="-52" y="16" fill="#34d399" fontSize="10" fontFamily="monospace">(1,1)</text>
                    <text x="35" y="16" fill="#34d399" fontSize="10" fontFamily="monospace">(0,N)</text>
                  </>
                )}
              </g>

              {/* Receives (Customer ◄► Loan) */}
              <g transform="translate(320, 800)" className="cursor-pointer">
                <polygon points="0,-30 55,0 0,30 -55,0" fill="#080808" stroke="#10b981" strokeWidth="2" />
                <text x="0" y="-3" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Receives</text>
                <text x="0" y="12" fill="#10b981" fontSize="10" fontFamily="monospace" textAnchor="middle">Loan Recipient</text>
                {diagramNotation === 'chen' && (
                  <>
                    <text x="25" y="-18" fill="#10b981" fontSize="11" fontWeight="bold">1</text>
                    <text x="25" y="28" fill="#10b981" fontSize="11" fontWeight="bold">N</text>
                  </>
                )}
              </g>

              {/* Guarantees (Customer ◄► Loan) */}
              <g transform="translate(160, 800)" className="cursor-pointer">
                <polygon points="0,-30 55,0 0,30 -55,0" fill="#080808" stroke="#f59e0b" strokeWidth="2" />
                <text x="0" y="-3" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Guarantees</text>
                <text x="0" y="12" fill="#f59e0b" fontSize="10" fontFamily="monospace" textAnchor="middle">Guarantor</text>
                {diagramNotation === 'chen' && (
                  <>
                    <text x="-25" y="-18" fill="#f59e0b" fontSize="11" fontWeight="bold">M</text>
                    <text x="-25" y="28" fill="#f59e0b" fontSize="11" fontWeight="bold">N</text>
                  </>
                )}
              </g>

              {/* Employs (Branch ◄► Employee) */}
              <g transform="translate(1900, 800)" className="cursor-pointer">
                <polygon points="0,-30 55,0 0,30 -55,0" fill="#080808" stroke="#10b981" strokeWidth="2" />
                <text x="0" y="-3" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Employs</text>
                <text x="0" y="12" fill="#10b981" fontSize="10" fontFamily="monospace" textAnchor="middle">Staff Employment</text>
                {diagramNotation === 'chen' && (
                  <>
                    <text x="25" y="-18" fill="#10b981" fontSize="11" fontWeight="bold">1</text>
                    <text x="25" y="28" fill="#10b981" fontSize="11" fontWeight="bold">N</text>
                  </>
                )}
              </g>

              {/* Grants (Branch ◄► Loan) */}
              <g transform="translate(1150, 780)" className="cursor-pointer">
                <polygon points="0,-30 55,0 0,30 -55,0" fill="#080808" stroke="#10b981" strokeWidth="2" />
                <text x="0" y="-3" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Grants</text>
                <text x="0" y="12" fill="#10b981" fontSize="10" fontFamily="monospace" textAnchor="middle">Loan Approval</text>
                {diagramNotation === 'chen' && (
                  <>
                    <text x="35" y="-14" fill="#10b981" fontSize="11" fontWeight="bold">1</text>
                    <text x="-35" y="24" fill="#10b981" fontSize="11" fontWeight="bold">N</text>
                  </>
                )}
              </g>

              {/* Schedules (Loan ◄► LoanInstallment - Weak double diamond) */}
              <g transform="translate(735, 1050)" className="cursor-pointer">
                <polygon points="0,-35 65,0 0,35 -65,0" fill="#080808" stroke="#10b981" strokeWidth="4" />
                <polygon points="0,-28 52,0 0,28 -52,0" fill="#080808" stroke="#10b981" strokeWidth="1" />
                <text x="0" y="-3" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Schedules</text>
                <text x="0" y="13" fill="#10b981" fontSize="10" fontFamily="monospace" textAnchor="middle">Installment Schedule</text>
                {diagramNotation === 'chen' && (
                  <>
                    <text x="-48" y="-14" fill="#10b981" fontSize="11" fontWeight="bold">1</text>
                    <text x="48" y="-14" fill="#10b981" fontSize="11" fontWeight="bold">N</text>
                  </>
                )}
              </g>

              {/* Employee Recursive Label */}
              <g transform="translate(2110, 1070)">
                <text x="0" y="0" fill="#f59e0b" fontSize="11" fontFamily="monospace" textAnchor="start">Supervises (1:N)</text>
              </g>
            </g>

            {/* ==========================================
                ENTITY BOXES
               ========================================== */}
            <g id="entities">
              {/* Customer */}
              <g
                transform="translate(230, 507)"
                className="cursor-pointer group"
                onClick={() => onSelectEntity?.('Customer')}
              >
                <rect x="0" y="0" width="180" height="85" rx="3" fill="#18181b" stroke="#10b981" strokeWidth="2.5" />
                <text x="90" y="32" fill="#ffffff" fontSize="16" fontWeight="bold" textAnchor="middle">Customer</text>
                <text x="90" y="50" fill="#a1a1aa" fontSize="11" fontFamily="sans-serif" textAnchor="middle">Strong Entity</text>
                <rect x="15" y="60" width="150" height="18" rx="2" fill="#080808" />
                <text x="90" y="73" fill="#10b981" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">PK: CustomerID</text>
              </g>

              {/* Account */}
              <g
                transform="translate(1060, 507)"
                className="cursor-pointer group"
                onClick={() => onSelectEntity?.('Account')}
              >
                <rect x="0" y="0" width="180" height="85" rx="3" fill="#18181b" stroke="#10b981" strokeWidth="2.5" />
                <text x="90" y="32" fill="#ffffff" fontSize="16" fontWeight="bold" textAnchor="middle">Account</text>
                <text x="90" y="50" fill="#a1a1aa" fontSize="11" fontFamily="sans-serif" textAnchor="middle">Strong Entity</text>
                <rect x="15" y="60" width="150" height="18" rx="2" fill="#080808" />
                <text x="90" y="73" fill="#10b981" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">PK: AccountID</text>
              </g>

              {/* Branch */}
              <g
                transform="translate(1810, 507)"
                className="cursor-pointer group"
                onClick={() => onSelectEntity?.('Branch')}
              >
                <rect x="0" y="0" width="180" height="85" rx="3" fill="#18181b" stroke="#10b981" strokeWidth="2.5" />
                <text x="90" y="32" fill="#ffffff" fontSize="16" fontWeight="bold" textAnchor="middle">Branch</text>
                <text x="90" y="50" fill="#a1a1aa" fontSize="11" fontFamily="sans-serif" textAnchor="middle">Strong Entity</text>
                <rect x="15" y="60" width="150" height="18" rx="2" fill="#080808" />
                <text x="90" y="73" fill="#10b981" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">PK: BranchID</text>
              </g>

              {/* Employee */}
              <g
                transform="translate(1810, 1007)"
                className="cursor-pointer group"
                onClick={() => onSelectEntity?.('Employee')}
              >
                <rect x="0" y="0" width="180" height="85" rx="3" fill="#18181b" stroke="#10b981" strokeWidth="2.5" />
                <text x="90" y="32" fill="#ffffff" fontSize="16" fontWeight="bold" textAnchor="middle">Employee</text>
                <text x="90" y="50" fill="#a1a1aa" fontSize="11" fontFamily="sans-serif" textAnchor="middle">Recursive Entity</text>
                <rect x="15" y="60" width="150" height="18" rx="2" fill="#080808" />
                <text x="90" y="73" fill="#10b981" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">PK: EmployeeID</text>
              </g>

              {/* Loan */}
              <g
                transform="translate(230, 1007)"
                className="cursor-pointer group"
                onClick={() => onSelectEntity?.('Loan')}
              >
                <rect x="0" y="0" width="180" height="85" rx="3" fill="#18181b" stroke="#10b981" strokeWidth="2.5" />
                <text x="90" y="32" fill="#ffffff" fontSize="16" fontWeight="bold" textAnchor="middle">Loan</text>
                <text x="90" y="50" fill="#a1a1aa" fontSize="11" fontFamily="sans-serif" textAnchor="middle">Strong Entity</text>
                <rect x="15" y="60" width="150" height="18" rx="2" fill="#080808" />
                <text x="90" y="73" fill="#10b981" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">PK: LoanID</text>
              </g>

              {/* LoanInstallment (Weak Entity - Double border) */}
              <g
                transform="translate(1060, 1007)"
                className="cursor-pointer group"
                onClick={() => onSelectEntity?.('LoanInstallment')}
              >
                <rect x="-6" y="-6" width="192" height="97" rx="3" fill="none" stroke="#10b981" strokeWidth="2" />
                <rect x="0" y="0" width="180" height="85" rx="3" fill="#18181b" stroke="#10b981" strokeWidth="2" />
                <text x="90" y="30" fill="#ffffff" fontSize="16" fontWeight="bold" textAnchor="middle">LoanInstallment</text>
                <text x="90" y="48" fill="#fbbf24" fontSize="11" fontFamily="sans-serif" textAnchor="middle">Weak Entity</text>
                <rect x="15" y="58" width="150" height="18" rx="2" fill="#080808" />
                <text x="90" y="71" fill="#f59e0b" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">Partial Key: InstNo</text>
              </g>

              {/* Transactions */}
              <g
                transform="translate(660, 117)"
                className="cursor-pointer group"
                onClick={() => onSelectEntity?.('Transactions')}
              >
                <rect x="0" y="0" width="180" height="85" rx="3" fill="#18181b" stroke="#10b981" strokeWidth="2.5" />
                <text x="90" y="32" fill="#ffffff" fontSize="16" fontWeight="bold" textAnchor="middle">Transactions</text>
                <text x="90" y="50" fill="#a1a1aa" fontSize="11" fontFamily="sans-serif" textAnchor="middle">Strong Entity</text>
                <rect x="15" y="60" width="150" height="18" rx="2" fill="#080808" />
                <text x="90" y="73" fill="#10b981" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">PK: TransactionID</text>
              </g>

              {/* BankCard */}
              <g
                transform="translate(1510, 117)"
                className="cursor-pointer group"
                onClick={() => onSelectEntity?.('BankCard')}
              >
                <rect x="0" y="0" width="180" height="85" rx="3" fill="#18181b" stroke="#10b981" strokeWidth="2.5" />
                <text x="90" y="32" fill="#ffffff" fontSize="16" fontWeight="bold" textAnchor="middle">BankCard</text>
                <text x="90" y="50" fill="#a1a1aa" fontSize="11" fontFamily="sans-serif" textAnchor="middle">Strong Entity</text>
                <rect x="15" y="60" width="150" height="18" rx="2" fill="#080808" />
                <text x="90" y="73" fill="#10b981" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">PK: CardID</text>
              </g>
            </g>

            {/* ==========================================
                ATTRIBUTE OVALS (CHEN NOTATION)
               ========================================== */}
            {showAttributes && (
              <g id="attribute-ovals">
                {/* Customer Attributes */}
                <g transform="translate(110, 420)">
                  <ellipse rx="48" ry="18" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" textDecoration="underline">CustomerID (PK)</text>
                </g>
                <g transform="translate(260, 400)">
                  <ellipse rx="45" ry="18" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">NationalCode (UK)</text>
                </g>
                <g transform="translate(410, 410)">
                  <ellipse rx="40" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">FirstName</text>
                </g>
                <g transform="translate(420, 470)">
                  <ellipse rx="40" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">LastName</text>
                </g>
                <g transform="translate(100, 660)">
                  {/* Multi-valued double oval */}
                  <ellipse rx="52" ry="20" fill="#18181b" stroke="#f59e0b" strokeWidth="1.5" />
                  <ellipse rx="46" ry="15" fill="#18181b" stroke="#f59e0b" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#f59e0b" fontSize="10" fontWeight="bold" textAnchor="middle">PhoneNumbers</text>
                </g>
                <g transform="translate(250, 680)">
                  {/* Derived dashed oval */}
                  <ellipse rx="40" ry="18" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />
                  <text x="0" y="4" fill="#34d399" fontSize="11" textAnchor="middle">Age (Derived)</text>
                </g>

                {/* Account Attributes */}
                <g transform="translate(970, 420)">
                  <ellipse rx="46" ry="18" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" textDecoration="underline">AccountID (PK)</text>
                </g>
                <g transform="translate(1150, 400)">
                  <ellipse rx="50" ry="18" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">AccNumber (UK)</text>
                </g>
                <g transform="translate(1310, 420)">
                  <ellipse rx="44" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">AccountType</text>
                </g>
                <g transform="translate(970, 680)">
                  <ellipse rx="40" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">Balance</text>
                </g>
                <g transform="translate(1310, 680)">
                  <ellipse rx="46" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">OpeningDate</text>
                </g>

                {/* Branch Attributes */}
                <g transform="translate(1740, 420)">
                  <ellipse rx="45" ry="18" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" textDecoration="underline">BranchID (PK)</text>
                </g>
                <g transform="translate(1900, 400)">
                  <ellipse rx="48" ry="18" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">BranchCode (UK)</text>
                </g>
                <g transform="translate(2060, 420)">
                  <ellipse rx="46" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">BranchName</text>
                </g>
                <g transform="translate(1740, 680)">
                  <ellipse rx="36" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">City</text>
                </g>
                <g transform="translate(2060, 680)">
                  <ellipse rx="52" ry="18" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />
                  <text x="0" y="4" fill="#34d399" fontSize="10" textAnchor="middle">TotalAccounts (Der)</text>
                </g>

                {/* Transactions Attributes */}
                <g transform="translate(520, 70)">
                  <ellipse rx="52" ry="18" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" textDecoration="underline">TransactionID (PK)</text>
                </g>
                <g transform="translate(670, 50)">
                  <ellipse rx="50" ry="18" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">TrackingCode (UK)</text>
                </g>
                <g transform="translate(830, 50)">
                  <ellipse rx="40" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">Amount</text>
                </g>
                <g transform="translate(970, 70)">
                  <ellipse rx="50" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">TransactionDate</text>
                </g>
                <g transform="translate(980, 160)">
                  <ellipse rx="50" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">TransactionType</text>
                </g>

                {/* BankCard Attributes */}
                <g transform="translate(1380, 70)">
                  <ellipse rx="44" ry="18" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" textDecoration="underline">CardID (PK)</text>
                </g>
                <g transform="translate(1530, 50)">
                  <ellipse rx="48" ry="18" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">CardNumber (UK)</text>
                </g>
                <g transform="translate(1680, 50)">
                  <ellipse rx="36" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">CVV2</text>
                </g>
                <g transform="translate(1820, 70)">
                  <ellipse rx="50" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">ExpirationDate</text>
                </g>
                <g transform="translate(1830, 160)">
                  <ellipse rx="40" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">PinCode</text>
                </g>

                {/* Loan Attributes */}
                <g transform="translate(110, 950)">
                  <ellipse rx="44" ry="18" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" textDecoration="underline">LoanID (PK)</text>
                </g>
                <g transform="translate(250, 930)">
                  <ellipse rx="40" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">LoanType</text>
                </g>
                <g transform="translate(400, 940)">
                  <ellipse rx="40" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">Amount</text>
                </g>
                <g transform="translate(110, 1170)">
                  <ellipse rx="45" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">InterestRate</text>
                </g>
                <g transform="translate(250, 1180)">
                  <ellipse rx="42" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">StartDate</text>
                </g>

                {/* LoanInstallment Attributes */}
                <g transform="translate(970, 1170)">
                  <ellipse rx="55" ry="18" fill="#78350f" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 2" />
                  <text x="0" y="4" fill="#fef3c7" fontSize="10" fontWeight="bold" textAnchor="middle">InstallmentNo (Part Key)</text>
                </g>
                <g transform="translate(1150, 1180)">
                  <ellipse rx="40" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">DueDate</text>
                </g>
                <g transform="translate(1310, 1170)">
                  <ellipse rx="38" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">Amount</text>
                </g>
                <g transform="translate(1320, 1050)">
                  <ellipse rx="36" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">Status</text>
                </g>

                {/* Employee Attributes */}
                <g transform="translate(1740, 1170)">
                  <ellipse rx="48" ry="18" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" textDecoration="underline">EmployeeID (PK)</text>
                </g>
                <g transform="translate(1900, 1180)">
                  <ellipse rx="40" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">Position</text>
                </g>
                <g transform="translate(2060, 1170)">
                  <ellipse rx="38" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">Salary</text>
                </g>
                <g transform="translate(2070, 1050)">
                  <ellipse rx="42" ry="18" fill="#18181b" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">HireDate</text>
                </g>

                {/* Relationship Attributes (Owns) */}
                <g transform="translate(735, 450)">
                  <ellipse rx="58" ry="18" fill="#78350f" stroke="#f59e0b" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#fef3c7" fontSize="10" fontWeight="bold" textAnchor="middle">Ownership%</text>
                </g>
                <g transform="translate(735, 650)">
                  <ellipse rx="62" ry="18" fill="#78350f" stroke="#f59e0b" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#fef3c7" fontSize="10" fontWeight="bold" textAnchor="middle">SignatoryRights</text>
                </g>

                {/* Relationship Attributes (Guarantees) */}
                <g transform="translate(90, 890)">
                  <ellipse rx="52" ry="18" fill="#78350f" stroke="#f59e0b" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#fef3c7" fontSize="10" textAnchor="middle">GuarantyAmt</text>
                </g>
                <g transform="translate(230, 890)">
                  <ellipse rx="52" ry="18" fill="#78350f" stroke="#f59e0b" strokeWidth="1.5" />
                  <text x="0" y="4" fill="#fef3c7" fontSize="10" textAnchor="middle">GuarantyType</text>
                </g>
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Dedicated Section for Downloading ER Diagram (Draw.io, Visio, SQL DDL, SVG) */}
      <div className="bg-[#111111] rounded-sm border border-white/10 p-6 shadow-xl text-white space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-medium uppercase tracking-[0.2em]">
              <Download className="w-4 h-4" />
              <span>Diagram Export & Script Generation Center</span>
            </div>
            <h3 className="text-base font-bold text-white mt-1">Download Center: Draw.io, Visio, DDL SQL Script & Vector SVG</h3>
            <p className="text-xs text-zinc-400 mt-0.5">Export full entity schemas, connectors, and database scripts to external modeling tools.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* 1. SVG Vector Download */}
          <div className="p-4 bg-[#080808] border border-white/10 hover:border-emerald-500 rounded-sm text-left space-y-3 transition group flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-white group-hover:text-emerald-400 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-emerald-400" />
                  <span>Scalable Vector SVG (.svg)</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded">Vector Image</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Direct high-resolution vector graphic file of the full Chen ER Diagram with all 8 core entities and attribute ovals.
              </p>
            </div>
            <button
              onClick={handleExportSVG}
              className="w-full mt-3 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-wider rounded-sm transition flex items-center justify-center gap-2"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download SVG Image</span>
            </button>
          </div>

          {/* 2. Draw.io Diagram Download */}
          <div className="p-4 bg-[#080808] border border-white/10 hover:border-emerald-500 rounded-sm text-left space-y-3 transition group flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-white group-hover:text-emerald-400 flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-emerald-400" />
                  <span>Draw.io Diagram (.drawio)</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-amber-500/10 text-amber-400 rounded">Diagrams.net</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                XML diagram file natively ready for import into app.diagrams.net or Draw.io desktop application.
              </p>
            </div>
            <button
              onClick={handleExportDrawIO}
              className="w-full mt-3 py-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider rounded-sm transition flex items-center justify-center gap-2"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .drawio File</span>
            </button>
          </div>

          {/* 3. Microsoft Visio VSDX Download */}
          <div className="p-4 bg-[#080808] border border-white/10 hover:border-emerald-500 rounded-sm text-left space-y-3 transition group flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-white group-hover:text-emerald-400 flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-blue-400" />
                  <span>Microsoft Visio (.vsdx)</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-blue-500/10 text-blue-400 rounded">Visio 2013+</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Native Visio OpenXML package file format containing vector entity shapes, key markers, and links.
              </p>
            </div>
            <button
              onClick={handleExportVSDX}
              className="w-full mt-3 py-2 bg-blue-500 hover:bg-blue-400 text-black font-bold text-xs uppercase tracking-wider rounded-sm transition flex items-center justify-center gap-2"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .vsdx File</span>
            </button>
          </div>

          {/* 4. Legacy Visio VDX Download */}
          <div className="p-4 bg-[#080808] border border-white/10 hover:border-emerald-500 rounded-sm text-left space-y-3 transition group flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-white group-hover:text-emerald-400 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-purple-400" />
                  <span>Legacy Visio XML (.vdx)</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-purple-500/10 text-purple-400 rounded">Visio 2003-2010</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                XML vector drawing format compatible with older versions of Microsoft Visio (2003 through 2010).
              </p>
            </div>
            <button
              onClick={handleExportVDX}
              className="w-full mt-3 py-2 bg-purple-500 hover:bg-purple-400 text-black font-bold text-xs uppercase tracking-wider rounded-sm transition flex items-center justify-center gap-2"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .vdx File</span>
            </button>
          </div>

          {/* 5. Automatic Generated DDL SQL Script Download */}
          <div className="p-4 bg-[#080808] border border-white/10 hover:border-emerald-500 rounded-sm text-left space-y-3 transition group flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-white group-hover:text-emerald-400 flex items-center gap-2">
                  <Database className="w-4 h-4 text-emerald-400" />
                  <span>Automatic DDL SQL Script (.sql)</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded">T-SQL 2022</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Full T-SQL DDL script with CREATE TABLE, PKs, FKs, CHECK constraints, IDENTITY columns, and initial seed data.
              </p>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <button
                onClick={handleDownloadDDL}
                className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-wider rounded-sm transition flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .sql</span>
              </button>
              <button
                onClick={handleCopyDDL}
                className="px-3 py-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-sm transition flex items-center justify-center"
                title="Copy DDL SQL Script"
              >
                {copiedFormat === 'sql' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* 6. Mermaid.js Diagram Syntax (.mmd) */}
          <div className="p-4 bg-[#080808] border border-white/10 hover:border-emerald-500 rounded-sm text-left space-y-3 transition group flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-white group-hover:text-emerald-400 flex items-center gap-2">
                  <Code className="w-4 h-4 text-cyan-400" />
                  <span>Mermaid Diagram (.mmd)</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-cyan-500/10 text-cyan-400 rounded">Markdown</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Mermaid.js markdown syntax for GitHub READMEs, Notion pages, and automated documentation generators.
              </p>
            </div>
            <button
              onClick={() => {
                const code = `erDiagram
    Customer ||--o{ Account : "Owns (N:M)"
    Customer ||--o{ Loan : "Receives (1:N)"
    Customer ||--o{ LoanGuarantor : "Guarantees (N:M)"
    Branch ||--o{ Account : "Manages (1:N)"
    Branch ||--o{ Employee : "Employs (1:N)"
    Branch ||--o{ Loan : "Approves (1:N)"
    Account ||--o{ Transactions : "Source (1:N)"
    Account ||--o{ BankCard : "Issues (1:N)"
    Loan ||--|{ LoanInstallment : "Schedules (1:N Weak)"
    Employee ||--o{ Employee : "Supervises (1:N Unary)"`;
                downloadFile(code, 'BankDB_ER_Diagram.mmd', 'text/plain');
              }}
              className="w-full mt-3 py-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs uppercase tracking-wider rounded-sm transition flex items-center justify-center gap-2"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .mmd</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
