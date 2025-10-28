import * as XLSX from 'xlsx';

export type ExcelRow = {
  [key: string]: string | number | undefined;
}

export class ExcelParser {
  /**
   * Parses an Excel file and returns the data as an array of objects
   * Expected format: Column A = field names, Column B = values (vertical layout)
   */
  static async parseFile(file: File): Promise<ExcelRow[]> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        try {
          const data = e.target?.result;
          if (!data) {
            reject(new Error('Failed to read file'));
            return;
          }

          const workbook = XLSX.read(data, { type: 'binary' });

          // Get the first worksheet
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];

          // Convert sheet to array of arrays to read vertical data
          const rawData = XLSX.utils.sheet_to_json<string[]>(worksheet, {
            header: 1, // Returns array of arrays instead of objects
            raw: false, // Format values as strings
            defval: '',
          });

          // Transform vertical format (Column A = headers, Column B = values)
          // into a single row object
          const result: ExcelRow = {};

          rawData.forEach((row) => {
            const fieldName = row[0]?.toString().trim();
            const fieldValue = row[1]?.toString().trim() || '';

            if (fieldName) {
              result[fieldName] = fieldValue;
            }
          });

          // Return as array with single object for consistency
          resolve([result]);
        } catch (error) {
          reject(error);
        }
      };

      reader.onerror = () => {
        reject(new Error('Error reading file'));
      };

      reader.readAsBinaryString(file);
    });
  }

  /**
   * Gets the column headers from the Excel file
   */
  static async getHeaders(file: File): Promise<string[]> {
    const data = await this.parseFile(file);
    if (data.length === 0) {
      return [];
    }
    return Object.keys(data[0]);
  }

  /**
   * Validates that the Excel file has data
   */
  static async validateFile(file: File): Promise<boolean> {
    try {
      const data = await this.parseFile(file);
      return data.length > 0;
    } catch {
      return false;
    }
  }

  /**
   * Gets a specific row from the Excel data
   */
  static getRow(data: ExcelRow[], rowIndex: number): ExcelRow | undefined {
    return data[rowIndex];
  }

  /**
   * Converts Excel row data to a string value
   */
  static getCellValue(row: ExcelRow, columnName: string): string {
    const value = row[columnName];
    if (value === undefined || value === null) {
      return '';
    }
    return String(value).trim();
  }
}
