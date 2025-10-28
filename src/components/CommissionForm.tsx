import { useState, useEffect } from 'react';
import { ExcelParser } from '../utils/excelParser';
import type { ExcelRow } from '../utils/excelParser';
import { PDFService } from '../services/pdfService';
import type { CommissionData } from '../services/pdfService';
import { FileUpload } from './FileUpload';

export function CommissionForm() {
  const [excelFile, setExcelFile] = useState<File | null>(null);
  const [excelData, setExcelData] = useState<ExcelRow[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [selectedRow, setSelectedRow] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string>('');

  // Default values for each field (Excel column names expected)
  // if the values are off even slightly the default values won't work.
  // This should probably be the headers from the excel spreadsheet rather than a static object
  const fieldDefaults: Record<string, string> = {
    address: 'Address',
    buyers: 'Buyers',
    sellers: 'Sellers',
    sellingPrice: 'Selling Price',
    closingDate: 'Closing Date',
    agent: 'Agent',
    title: 'Title',
    compensation: 'Compensation to seller/buyer',
    grt: 'GRT',
  };

  // 

  // Field mapping state - initialized with default values
  const [fieldMapping, setFieldMapping] = useState<Record<string, string>>(fieldDefaults);

  const fieldLabels: Record<string, string> = {
    address: 'Address',
    buyers: 'Buyers',
    sellers: 'Sellers',
    sellingPrice: 'Selling Price',
    closingDate: 'Closing Date',
    agent: 'Agent',
    title: 'Title Company',
    compensation: 'Compensation to seller/buyer',
    grt: 'GRT',
  };

  useEffect(() => {
    if (excelFile) {
      handleFileUpload(excelFile);
    }
  }, [excelFile]);

  const handleFileUpload = async (file: File) => {
    try {
      setError('');
      const data = await ExcelParser.parseFile(file);
      const excelHeaders = await ExcelParser.getHeaders(file);

      setExcelData(data);
      setHeaders(excelHeaders);

      // // Expected Excel column names based on your mapping
      // const excelFieldNames: Record<string, string> = {
      //   address: 'Address',
      //   buyers: 'Buyers',
      //   sellers: 'Sellers',
      //   sellingPrice: 'Selling Price',
      //   closingDate: 'Closing Date',
      //   agent: 'Agent',
      //   title: 'Title',
      //   compensation: 'Compensation to seller/buyer',
      //   grt: 'GRT',
      // };

      // // Initialize auto-mapping object
      // const autoMapping: Record<string, string> = {};

      // // Try to auto-map by exact match first, then case-insensitive
      // Object.keys(fieldMapping).forEach((field) => {
      //   const expectedName = excelFieldNames[field];

      //   // Try exact match first
      //   let matchingHeader = excelHeaders.find((h) => h === expectedName);

      //   // If no exact match, try case-insensitive
      //   if (!matchingHeader) {
      //     matchingHeader = excelHeaders.find(
      //       (h) => h.toLowerCase().trim() === expectedName.toLowerCase().trim()
      //     );
      //   }

      //   if (matchingHeader) {
      //     autoMapping[field] = matchingHeader;
      //   }
      // });

      // // Set all mappings at once
      // setFieldMapping(autoMapping);

      // console.log('Auto-mapped fields:', autoMapping);
      // console.log('Available headers:', headers, excelHeaders);
    } catch (err) {
      setError('Error parsing Excel file. Please check the file format.');
      console.error(err);
    }
  };

  const handleMappingChange = (field: string, columnName: string) => {
    setFieldMapping((prev) => ({
      ...prev,
      [field]: columnName,
    }));
  };

  const calculateValues = (row: ExcelRow): CommissionData => {
    const getValue = (field: string) => {
      const column = fieldMapping[field];
      return column ? ExcelParser.getCellValue(row, column) : '';
    };

    const compensation = parseFloat(getValue('compensation').replace(/[^0-9.-]/g, '')) || 0;
    const grtValue = parseFloat(getValue('grt').replace(/[^0-9.-]/g, '')) || 0;

    return {
      propertyAddress: getValue('address'),
      salesPrice: getValue('sellingPrice'),
      closingDate: getValue('closingDate'),
      seller: getValue('sellers'),
      buyer: getValue('buyers'),
      titleCompany: getValue('title'),
      escrowOfficer: '',
      listingBroker: '',
      sellingBroker: '',
      commissionAmount: compensation.toFixed(2),
      commissionPercent: '',
      grtLocationCode: '',
      grtPercent: '',
      grtAmount: grtValue.toFixed(2),
      totalCommissionGRT: (compensation + grtValue).toFixed(2),
      associateBrokerName: getValue('agent'),
      associateBrokerAmount: compensation.toFixed(2),
      nmgrtAmount: grtValue.toFixed(2),
      totalPayout: (compensation + grtValue).toFixed(2),
      todaysDate: new Date().toLocaleDateString(),
    };
  };

  const handleGeneratePDF = async () => {
    try {
      setIsProcessing(true);
      setError('');

      const row = excelData[selectedRow];
      if (!row) {
        setError('No data selected');
        return;
      }

      const data = calculateValues(row);

      // Load template and fill it
      const templateBytes = await PDFService.loadTemplate();
      const pdfBytes = await PDFService.fillTemplate(templateBytes, data);

      // Download the PDF
      const filename = `Commission_Disbursement_${data.propertyAddress.replace(/[^a-z0-9]/gi, '_')}_${Date.now()}.pdf`;
      PDFService.downloadPDF(pdfBytes, filename);
    } catch (err) {
      setError('Error generating PDF. Please check your data and try again.');
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <h1>Commission Disbursement Generator</h1>

      <FileUpload onFileSelected={setExcelFile} />

      {error && (
        <div style={{
          padding: '10px',
          backgroundColor: '#fee',
          border: '1px solid #fcc',
          borderRadius: '4px',
          marginBottom: '20px',
          color: '#c00'
        }}>
          {error}
        </div>
      )}

      {excelData.length > 0 && (
        <>
          <div style={{ marginBottom: '30px' }}>
            <h2>Map Excel Columns to PDF Fields</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              {Object.entries(fieldLabels).map(([field, label]) => {
                return (
                <div key={field} style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={{ marginBottom: '5px', fontWeight: 'bold', fontSize: '14px' }}>
                    {label}:
                  </label>
                  {console.log('field', field, 'fieldMapping', fieldMapping[field], 'label', label)}
                  <select
                    value={fieldMapping[field]}
                    onChange={(e) => handleMappingChange(field, e.target.value)}
                    style={{
                      padding: '8px',
                      borderRadius: '4px',
                      border: '1px solid #ccc',
                      fontSize: '14px',
                    }}
                  >
                    {headers.map((header) => (
                      <option key={header} value={header}>
                        {header}
                      </option>
                    ))}
                  </select>
                </div>
              )})}
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ marginRight: '10px', fontWeight: 'bold' }}>Select Row:</label>
            <select
              value={selectedRow}
              onChange={(e) => setSelectedRow(Number(e.target.value))}
              style={{
                padding: '8px',
                borderRadius: '4px',
                border: '1px solid #ccc',
                fontSize: '14px',
              }}
            >
              {excelData.map((row, index) => (
                <option key={index} value={index}>
                  Row {index + 1} - {ExcelParser.getCellValue(row, fieldMapping.address || headers[0])}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleGeneratePDF}
            disabled={isProcessing}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              fontWeight: 'bold',
              backgroundColor: isProcessing ? '#ccc' : '#646cff',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: isProcessing ? 'not-allowed' : 'pointer',
              width: '100%',
            }}
          >
            {isProcessing ? 'Generating PDF...' : 'Generate Commission Disbursement PDF'}
          </button>
        </>
      )}
    </div>
  );
}
