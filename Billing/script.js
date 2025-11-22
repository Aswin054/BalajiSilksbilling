// Global variables
let items = [];
let itemCounters = {
    'Silk saree': 0,
    'Cotton saree': 0
};
let billNumber = 1;

// DOM elements
const sareeTypeSelect = document.getElementById('sareeType');
const priceInput = document.getElementById('price');
const billBySelect = document.getElementById('billBy');
const paymentMethodSelect = document.getElementById('paymentMethod');
const addItemBtn = document.getElementById('addItem');
const generateBillBtn = document.getElementById('generateBill');
const newBillBtn = document.getElementById('newBill');
const itemsList = document.getElementById('itemsList');
const totalAmountSpan = document.getElementById('totalAmount');

// Initialize
window.addEventListener('load', () => {
    priceInput.focus();
    updateItemsList();
});

// Add item event
addItemBtn.addEventListener('click', addItem);

// Enter key support for price input
priceInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addItem();
    }
});

// Generate bill event
generateBillBtn.addEventListener('click', generateBill);

// New bill event
newBillBtn.addEventListener('click', newBill);

// Add item function
function addItem() {
    const sareeType = sareeTypeSelect.value;
    const price = parseFloat(priceInput.value);

    // Validation
    if (!price || price <= 0) {
        alert('Please enter a valid price');
        priceInput.focus();
        return;
    }

    // Increment counter for this type
    itemCounters[sareeType]++;

    // Create item object
    const item = {
        id: Date.now(),
        type: sareeType,
        name: `${sareeType} ${itemCounters[sareeType]}`,
        price: price
    };

    // Add to items array
    items.push(item);

    // Update UI
    updateItemsList();
    updateTotal();

    // Clear and focus price input
    priceInput.value = '';
    priceInput.focus();
}

// Remove item function
function removeItem(id) {
    const itemIndex = items.findIndex(item => item.id === id);
    if (itemIndex > -1) {
        const removedItem = items[itemIndex];
        items.splice(itemIndex, 1);

        // Renumber items of the same type
        renumberItems(removedItem.type);

        // Update UI
        updateItemsList();
        updateTotal();
    }
}

// Renumber items of a specific type
function renumberItems(type) {
    let counter = 0;
    items.forEach(item => {
        if (item.type === type) {
            counter++;
            item.name = `${type} ${counter}`;
        }
    });
    itemCounters[type] = counter;
}

// Update items list display
function updateItemsList() {
    if (items.length === 0) {
        itemsList.innerHTML = '<div class="empty-message">No items added yet</div>';
        return;
    }

    itemsList.innerHTML = items.map(item => `
        <div class="item">
            <div class="item-info">
                <div class="item-name">${item.name}</div>
                <div class="item-price">₹${item.price.toFixed(2)}</div>
            </div>
            <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
        </div>
    `).join('');
}

// Update total amount
function updateTotal() {
    const total = items.reduce((sum, item) => sum + item.price, 0);
    totalAmountSpan.textContent = total.toFixed(2);
}

// Generate bill function
function generateBill() {
    if (items.length === 0) {
        alert('Please add items before generating bill');
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Page settings
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 15;
    let yPosition = 20;

    // Header - Line 1 (centered, bold, larger)
    doc.setFontSize(18);
    doc.setFont(undefined, 'bold');
    doc.text('Shri Balaji Silk House', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 8;

    // Header - Line 2 (centered)
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text('Silk and Cotton Sarees, Wholesale and Retail Dealers', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 6;

    // Header - Line 3 (centered)
    doc.text('13/B, Kamakshi Amman North Mada Street, Kanchipuram 631 502.', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 6;

    // Header - Line 4 (centered)
    doc.text('Phone: 8122766281', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 10;

    // Separator line
    doc.setLineWidth(0.5);
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 8;

    // Bill details
    doc.setFontSize(10);
    const currentDate = new Date();
    const formattedDate = `${String(currentDate.getDate()).padStart(2, '0')}/${String(currentDate.getMonth() + 1).padStart(2, '0')}/${currentDate.getFullYear()}`;
    const billBy = billBySelect.value;
    const paymentMethod = paymentMethodSelect.value;

    // First row: Bill No, Date, Bill By
    doc.text(`Bill No: ${billNumber}`, margin, yPosition);
    doc.text(`Date: ${formattedDate}`, pageWidth / 2, yPosition);
    doc.text(`Bill By: ${billBy}`, pageWidth - margin - 40, yPosition);
    yPosition += 6;

    // Second row: Payment Method
    doc.text(`Payment Method: ${paymentMethod}`, margin, yPosition);
    yPosition += 10;

    // Table setup
    const tableStartY = yPosition;
    const col1Width = 20; // S.No.
    const col2Width = 120; // Item
    const col3Width = 40; // Amount

    // Table header
    doc.setFontSize(11);
    doc.setFont(undefined, 'bold');
    doc.rect(margin, yPosition, col1Width, 8);
    doc.rect(margin + col1Width, yPosition, col2Width, 8);
    doc.rect(margin + col1Width + col2Width, yPosition, col3Width, 8);

    doc.text('S.No.', margin + col1Width / 2, yPosition + 5.5, { align: 'center' });
    doc.text('Item', margin + col1Width + col2Width / 2, yPosition + 5.5, { align: 'center' });
    doc.text('Amount', margin + col1Width + col2Width + col3Width / 2, yPosition + 5.5, { align: 'center' });
    yPosition += 8;

    // Table rows
    doc.setFont(undefined, 'normal');
    doc.setFontSize(10);

    items.forEach((item, index) => {
        // Check for page break
        if (yPosition > pageHeight - 30) {
            doc.addPage();
            yPosition = 20;
        }

        const rowHeight = 8;

        // Draw cells
        doc.rect(margin, yPosition, col1Width, rowHeight);
        doc.rect(margin + col1Width, yPosition, col2Width, rowHeight);
        doc.rect(margin + col1Width + col2Width, yPosition, col3Width, rowHeight);

        // Draw content
        doc.text(String(index + 1), margin + col1Width / 2, yPosition + 5.5, { align: 'center' });
        doc.text(item.name, margin + col1Width + 5, yPosition + 5.5);
        doc.text(item.price.toFixed(2), margin + col1Width + col2Width + col3Width - 5, yPosition + 5.5, { align: 'right' });

        yPosition += rowHeight;
    });

    // Total row
    yPosition += 5;
    doc.setFont(undefined, 'bold');
    doc.setFontSize(12);

    const total = items.reduce((sum, item) => sum + item.price, 0);
    doc.text('Total Amount:', margin + col1Width + 5, yPosition);
    doc.text(total.toFixed(2), margin + col1Width + col2Width + col3Width - 5, yPosition, { align: 'right' });

    // Save PDF
    doc.save(`Bill_${billNumber}_${formattedDate.replace(/\//g, '-')}.pdf`);

    // Increment bill number for next bill
    billNumber++;

    alert('Bill generated successfully!');
}

// New bill function
function newBill() {
    if (items.length > 0) {
        const confirm = window.confirm('Are you sure you want to start a new bill? All current items will be cleared.');
        if (!confirm) return;
    }

    // Reset everything
    items = [];
    itemCounters = {
        'Silk saree': 0,
        'Cotton saree': 0
    };

    // Update UI
    updateItemsList();
    updateTotal();
    priceInput.value = '';
    priceInput.focus();
}
