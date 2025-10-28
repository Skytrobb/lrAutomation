import { PDFDocument } from 'pdf-lib';

export type CommissionData = {
  propertyAddress: string;
  salesPrice: string;
  closingDate: string;
  seller: string;
  buyer: string;
  titleCompany: string;
  escrowOfficer: string;
  listingBroker: string;
  sellingBroker: string;
  commissionAmount: string;
  commissionPercent: string;
  grtLocationCode: string;
  grtPercent: string;
  grtAmount: string;
  totalCommissionGRT: string;
  associateBrokerName: string;
  associateBrokerAmount: string;
  associateBrokerName2?: string;
  associateBrokerAmount2?: string;
  referralBrokerName?: string;
  referralBrokerAmount?: string;
  nmgrtAmount: string;
  totalPayout: string;
  todaysDate: string;
}

export class PDFService {
  /**
   * Gets all form field names from the PDF (for debugging)
   */
  static async getFormFieldNames(templateBytes: ArrayBuffer): Promise<string[]> {
    const pdfDoc = await PDFDocument.load(templateBytes);
    const form = pdfDoc.getForm();
    const fields = form.getFields();
    return fields.map(field => field.getName());
  }

  /**
   * Fills the commission disbursement template with provided data using form fields
   */
  static async fillTemplate(templateBytes: ArrayBuffer, data: CommissionData): Promise<Uint8Array> {
    const pdfDoc = await PDFDocument.load(templateBytes);
    const form = pdfDoc.getForm();

    // Log available fields for debugging
    const fieldNames = await this.getFormFieldNames(templateBytes);
    console.log('Available PDF form fields:', fieldNames);

    // Helper function to safely fill a text field
    const fillField = (fieldName: string, value: string) => {
      try {
        const field = form.getTextField(fieldName);
        field.setText(value);
      } catch (error) {
        console.warn(`Field "${fieldName}" not found in PDF form`);
      }
    };

    // Fill PDF form fields using your mapping:
    // Excel Field : PDF Field
    // Address : Address
    // Buyers : Buyer
    // Sellers : Seller
    // Selling Price : SalesPrice
    // Closing Date : ClosingDate
    // Agent : Agent
    // Title : TitleCompany
    // Compensation to seller/buyer : Compensation
    // GRT : GRT

    fillField('Address', data.propertyAddress);
    fillField('Buyer', data.buyer);
    fillField('Seller', data.seller);
    fillField('SalesPrice', data.salesPrice);
    fillField('ClosingDate', data.closingDate);
    fillField('Agent', data.associateBrokerName);
    fillField('TitleCompany', data.titleCompany);
    fillField('Compensation', data.commissionAmount);
    fillField('GRT', data.grtAmount);

    return await pdfDoc.save();
  }

  /**
   * Downloads the PDF with the specified filename
   */
  static downloadPDF(pdfBytes: Uint8Array, filename: string): void {
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  /**
   * Loads the template PDF from the public folder
   */
  static async loadTemplate(): Promise<ArrayBuffer> {
    const response = await fetch('/LRobbins Real Estate Commission Disbursement-with forms.pdf');
    if (!response.ok) {
      throw new Error('Failed to load template PDF');
    }
    return await response.arrayBuffer();
  }
}
