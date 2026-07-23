import { sqlEngine } from './sqlEngine';

export interface PythonExecutionLog {
  id: string;
  timestamp: string;
  step: string;
  codeSnippet: string;
  status: 'success' | 'error' | 'info';
  output: string;
  data?: any[];
}

export class PythonBankSimulator {
  public static runScriptStep(action: 'select' | 'insert' | 'update' | 'delete'): PythonExecutionLog[] {
    const logs: PythonExecutionLog[] = [];
    const now = () => new Date().toLocaleTimeString('en-US');

    if (action === 'select') {
      logs.push({
        id: Math.random().toString(),
        timestamp: now(),
        step: 'Connection to SQL Server',
        codeSnippet: `conn = pyodbc.connect('DRIVER={SQL Server};SERVER=localhost\\\\SQLEXPRESS;DATABASE=BankDB;Trusted_Connection=yes;')`,
        status: 'info',
        output: ' Connected to SQL Server successfully (pyodbc session initialized).'
      });

      const q1 = sqlEngine.runQuery('SELECT CustomerID, FirstName, LastName, Phone, Email FROM Customer LIMIT 5');
      logs.push({
        id: Math.random().toString(),
        timestamp: now(),
        step: 'Query 1 Execution: Customer List',
        codeSnippet: `df = pd.read_sql("SELECT CustomerID, FirstName, LastName, Phone FROM Customer", conn)`,
        status: 'success',
        output: `Retrieved ${q1.data?.length || 0} records successfully.`,
        data: q1.data
      });

      const q2 = sqlEngine.runQuery(`
        SELECT c.CustomerID, CONCAT(c.FirstName, ' ', c.LastName) AS CustomerName, COUNT(a.AccountID) AS TotalAccounts
        FROM Customer c
        JOIN Account a ON c.CustomerID = a.CustomerID
        GROUP BY c.CustomerID, c.FirstName, c.LastName
        HAVING COUNT(a.AccountID) > 1
      `);
      logs.push({
        id: Math.random().toString(),
        timestamp: now(),
        step: 'Query 2 Execution: Customers with > 1 Account',
        codeSnippet: `df2 = pd.read_sql("SELECT CustomerID, COUNT(AccountID) ... HAVING COUNT > 1", conn)`,
        status: 'success',
        output: `Retrieved ${q2.data?.length || 0} customer records with more than 1 account.`,
        data: q2.data
      });
    }

    if (action === 'insert') {
      const nextId = Math.floor(Math.random() * 900) + 100;
      const newNatCode = `00${Math.floor(Math.random() * 89999999 + 10000000)}`;
      const insertSql = `INSERT INTO Customer VALUES (${nextId}, '${newNatCode}', 'Peyman', 'Sharifi', '09123339900', 'peyman@gmail.com', '120 Broadway, New York, NY', '2023-10-10')`;

      const res = sqlEngine.runQuery(insertSql);
      logs.push({
        id: Math.random().toString(),
        timestamp: now(),
        step: '31. Insert New Customer (INSERT)',
        codeSnippet: `cursor.execute("INSERT INTO Customer VALUES (?, ?, ?, ...)", ('${newNatCode}', 'Peyman', 'Sharifi', ...))\nconn.commit()`,
        status: res.success ? 'success' : 'error',
        output: res.success ? ` New customer 'Peyman Sharifi' inserted successfully! (ID: ${nextId})` : ` Error: ${res.error}`
      });

      const checkInserted = sqlEngine.runQuery(`SELECT * FROM Customer WHERE CustomerID = ${nextId}`);
      logs.push({
        id: Math.random().toString(),
        timestamp: now(),
        step: 'Verify Inserted Record',
        codeSnippet: `pd.read_sql("SELECT * FROM Customer WHERE CustomerID = ${nextId}", conn)`,
        status: 'info',
        output: 'Inserted row in database:',
        data: checkInserted.data
      });
    }

    if (action === 'update') {
      const newPhone = `0912${Math.floor(Math.random() * 8999999 + 1000000)}`;
      const updateSql = `UPDATE Customer SET Phone = '${newPhone}' WHERE CustomerID = 1`;

      const res = sqlEngine.runQuery(updateSql);
      logs.push({
        id: Math.random().toString(),
        timestamp: now(),
        step: '32. Update Record Information (UPDATE)',
        codeSnippet: `cursor.execute("UPDATE Customer SET Phone = ? WHERE CustomerID = ?", ('${newPhone}', 1))\nconn.commit()`,
        status: res.success ? 'success' : 'error',
        output: res.success ? ` Customer ID 1 phone number updated to '${newPhone}' successfully.` : ` Error: ${res.error}`
      });

      const checkUpdated = sqlEngine.runQuery('SELECT CustomerID, FirstName, LastName, Phone FROM Customer WHERE CustomerID = 1');
      logs.push({
        id: Math.random().toString(),
        timestamp: now(),
        step: 'Verify Updated Record',
        codeSnippet: `pd.read_sql("SELECT * FROM Customer WHERE CustomerID = 1", conn)`,
        status: 'info',
        output: 'Updated record details for Customer ID 1:',
        data: checkUpdated.data
      });
    }

    if (action === 'delete') {
      // Create temporary customer to safely delete without FK violations
      const tempId = 999;
      sqlEngine.runQuery(`INSERT INTO Customer VALUES (999, '9999999999', 'Test', 'Customer', '09000000000', 'test@test.com', 'Address', '2023-01-01')`);

      const deleteSql = `DELETE FROM Customer WHERE CustomerID = ${tempId}`;
      const res = sqlEngine.runQuery(deleteSql);

      logs.push({
        id: Math.random().toString(),
        timestamp: now(),
        step: '33. Delete Customer (DELETE)',
        codeSnippet: `cursor.execute("DELETE FROM Customer WHERE CustomerID = ?", (${tempId},))\nconn.commit()`,
        status: res.success ? 'success' : 'error',
        output: res.success ? ` Test customer with ID ${tempId} deleted successfully.` : ` Error: ${res.error}`
      });
    }

    return logs;
  }
}
