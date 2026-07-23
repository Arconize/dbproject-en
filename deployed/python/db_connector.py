import os
import pyodbc
from typing import List, Dict, Any, Optional

class BankDatabaseManager:
    """
    Modular Database Manager handling MS SQL Server / pyodbc connections,
    parametric queries, transaction management, and safe CRUD operations.
    """
    def __init__(self, connection_string: Optional[str] = None):
        if connection_string is None:
            server = os.getenv('DB_SERVER', 'localhost')
            database = os.getenv('DB_NAME', 'BankDB')
            user = os.getenv('DB_USER', 'sa')
            password = os.getenv('DB_PASSWORD', 'YourPassword123')
            driver = os.getenv('DB_DRIVER', '{ODBC Driver 17 for SQL Server}')
            self.connection_string = f"DRIVER={driver};SERVER={server};DATABASE={database};UID={user};PWD={password}"
        else:
            self.connection_string = connection_string
        
        self.conn = None

    def connect(self):
        """Establishes database connection."""
        try:
            self.conn = pyodbc.connect(self.connection_string, autocommit=False)
            print("Successfully connected to Banking Database.")
        except pyodbc.Error as e:
            print(f"Error connecting to database: {e}")
            raise

    def execute_query(self, query: str, params: tuple = ()) -> List[Dict[str, Any]]:
        """Executes a SELECT query and returns records as a list of dictionaries."""
        if not self.conn:
            self.connect()
        
        cursor = self.conn.cursor()
        try:
            cursor.execute(query, params)
            columns = [column[0] for column in cursor.description]
            results = []
            for row in cursor.fetchall():
                results.append(dict(zip(columns, row)))
            return results
        finally:
            cursor.close()

    def execute_non_query(self, query: str, params: tuple = ()) -> int:
        """Executes INSERT, UPDATE, or DELETE query with transaction commit/rollback."""
        if not self.conn:
            self.connect()
        
        cursor = self.conn.cursor()
        try:
            cursor.execute(query, params)
            rows_affected = cursor.rowcount
            self.conn.commit()
            return rows_affected
        except pyodbc.Error as e:
            self.conn.rollback()
            print(f"Transaction failed and rolled back: {e}")
            raise
        finally:
            cursor.close()

    def close(self):
        """Closes the active database connection."""
        if self.conn:
            self.conn.close()
            print("Database connection closed.")
