# Shri Balaji Silk House - Billing Software

A simple, user-friendly billing application for generating bills for sarees with manual price entry.

## Features

- **Easy to Use**: Simple interface designed for users with minimal technical knowledge
- **Manual Price Entry**: Enter individual prices for each saree (supports bargaining)
- **Responsive Design**: Works perfectly on both desktop computers and mobile phones
- **PDF Bills**: Generate and download professional bills in PDF format
- **No Internet Required**: Works offline after initial load (except for PDF generation library)

## How to Use

### Opening the Application

1. Open the `index.html` file in any web browser (Chrome, Firefox, Edge, etc.)
2. The application will load and you'll see a simple interface

### Creating a Bill

1. **Add Sarees**:
   - Enter the price of a saree in the "Enter Saree Price" field
   - Click the "Add Saree" button (or press Enter)
   - Repeat for each saree you want to add

2. **View Items**:
   - All added sarees will appear in the "Items Added" section
   - You can remove any item by clicking the "Remove" button next to it
   - The total amount is automatically calculated and displayed

3. **Generate Bill**:
   - Once you've added all sarees, click the "Generate Bill" button
   - A PDF file will be downloaded automatically
   - The PDF includes:
     - Shop header with name and address
     - Bill number and date
     - List of all sarees with prices
     - Total amount

4. **Start New Bill**:
   - Click the "New Bill" button to clear all items and start fresh

## Bill Format

Each generated bill includes:

- **Header**:
  - Shri Balaji Silk House (centered)
  - Silk and Cotton Sarees, Wholesale and Retail Dealers
  - 13/B, Kamakshi Amman North Mada Street, Kanchipuram 631 502.

- **Bill Details**:
  - Date
  - Bill number (auto-incremented)
  - Itemized list of sarees
  - Total amount

## Technical Details

- **Technology**: HTML, CSS, JavaScript (vanilla)
- **PDF Generation**: jsPDF library (loaded from CDN)
- **Browser Compatibility**: Works on all modern browsers
- **Mobile Friendly**: Optimized for touch screens and small displays

## File Structure

```
Billing/
├── index.html      # Main application file
├── styles.css      # Styling and responsive design
├── script.js       # Application logic
└── README.md       # This file
```

## Tips for Best Experience

- On mobile phones, the interface is optimized for easy tapping
- Large buttons make it easy to use even with larger fingers
- The input field automatically focuses for quick entry
- Press Enter key after entering price to quickly add items
- Bills are automatically numbered sequentially

## Support

For any issues or questions, please refer to the application developer.

