# Sample Excel Format for Commission Disbursement

## VERTICAL FORMAT (Column A = Field Names, Column B = Values)

The Excel parser expects a **vertical layout**:

- **Column A** = Field names (headers)
- **Column B** = Field values (data)

## Excel Layout Example

```
     A                          B
1    Property Address           123 Main St, Albuquerque, NM 87110
2    Sales Price                500000
3    Closing Date               12/15/2024
4    Seller                     John Doe
5    Buyer                      Jane Smith
6    Title Company              ABC Title
7    Escrow Officer             Sarah Johnson
8    Listing Broker             XYZ Realty
9    Selling Broker             ABC Realty
10   Commission Amount          15000
11   Commission %               3
12   GRT Location Code          01-5115
13   GRT %                      8.3125
14   Associate Broker Name      Lori Robbins
```

## Requirements

1. **Column A contains field names** (one per row)
2. **Column B contains the corresponding values**
3. **No merged cells**
4. **Save as .xlsx** format (not .xls or other formats)
5. Each row represents one field and its value

## Required Columns

You need these columns (names can vary, you'll map them in the tool):

- **Property Address** - Full property address
- **Sales Price** - Total sales price as number (e.g., 500000 or $500,000)
- **Closing Date** - Date of closing (e.g., 12/15/2024)
- **Seller** - Seller name
- **Buyer** - Buyer name
- **Title Company** - Title company name
- **Escrow Officer** - Escrow officer name
- **Listing Broker** - Listing broker/brokerage name
- **Selling Broker** - Selling broker/brokerage name
- **Commission Amount** - Commission amount as number (e.g., 15000)
- **Commission %** - Commission percentage (e.g., 3 or 3%)
- **GRT Location Code** - GRT location code
- **GRT %** - GRT percentage as number (e.g., 8.3125)
- **Associate Broker Name** - Name of the associate broker

## Simple Example Table

| Property Address | Sales Price | Closing Date | Seller | Buyer | Title Company | Escrow Officer | Listing Broker | Selling Broker | Commission Amount | Commission % | GRT Location Code | GRT % | Associate Broker Name |
|-----------------|-------------|--------------|--------|-------|---------------|----------------|----------------|----------------|-------------------|--------------|-------------------|-------|---------------------|
| 123 Main St, Albuquerque, NM 87110 | 500000 | 12/15/2024 | John Doe | Jane Smith | ABC Title | Sarah Johnson | XYZ Realty | ABC Realty | 15000 | 3 | 01-5115 | 8.3125 | Lori Robbins |

## Troubleshooting

- **If values aren't showing up**: Check that Row 1 has headers and Row 2 has data
- **If parser fails**: Make sure you saved as .xlsx and there are no empty rows at the top
- **If columns don't auto-map**: Use the dropdown menus in the tool to manually map each column

## Notes

- The tool will auto-calculate GRT amount and totals based on the commission amount and GRT percentage
- Each row in the Excel file represents one commission disbursement form
- Column names can vary - the tool provides a mapping interface to match your Excel columns to the PDF fields
