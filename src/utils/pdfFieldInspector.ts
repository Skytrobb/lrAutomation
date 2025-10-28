import { PDFDocument } from 'pdf-lib';

/**
 * Utility to inspect PDF form fields
 */
export async function inspectPdfFields(pdfBytes: ArrayBuffer): Promise<string[]> {
  const pdfDoc = await PDFDocument.load(pdfBytes);
  const form = pdfDoc.getForm();
  const fields = form.getFields();

  return fields.map(field => field.getName());
}

/**
 * Logs PDF field names to console for debugging
 */
export async function logPdfFields(pdfPath: string): Promise<void> {
  const response = await fetch(pdfPath);
  const arrayBuffer = await response.arrayBuffer();
  const fieldNames = await inspectPdfFields(arrayBuffer);

  console.log('PDF Form Fields:', fieldNames);
  fieldNames.forEach((name, index) => {
    console.log(`  ${index + 1}. ${name}`);
  });
}
