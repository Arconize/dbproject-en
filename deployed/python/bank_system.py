# =================================================================
# Final Database Design Project - Part 5: SQL Server Python Client
# Libraries: pyodbc (SQL Server Connection) and pandas (DataFrames)
# =================================================================

import pyodbc
import pandas as pd

# 1. Database Connection String Configuration
SERVER_NAME = r'localhost\SQLEXPRESS'  # Or your SQL Server Host / IP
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
        print(" Connected successfully to SQL Server!\n")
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
            print("\n")
        except Exception as e:
            print(f"Error running query: {e}\n")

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
    print(" Starting Python SQL Server Client App...\n")
    connection = connect_to_database()
    if connection:
        execute_select_queries(connection)
        perform_insert_operation(connection)
        perform_update_operation(connection)
        perform_delete_operation(connection)
        connection.close()
        print(" Connection to SQL Server closed.")
