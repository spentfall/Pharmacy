const fs = require('fs');
const path = require('path');

const TOTAL_ITEMS = 1284;
const LOW_STOCK_COUNT = 12;
const EXPIRED_COUNT = 5;
const NORMAL_COUNT = TOTAL_ITEMS - LOW_STOCK_COUNT - EXPIRED_COUNT;

const MEDICINE_NAMES = [
    "Paracetamol", "Amoxicillin", "Ibuprofen", "Cetirizine", "Metformin", "Amlodipine", "Omeprazole",
    "Simvastatin", "Lisinopril", "Azithromycin", "Ciprofloxacin", "Doxycycline", "Gabapentin",
    "Tramadol", "Prednisone", "Albuterol", "Losartan", "Hydrochlorothiazide", "Pantoprazole",
    "Meloxicam", "Clopidogrel", "Furosemide", "Metoprolol", "Escitalopram", "Sertraline"
];

const CATEGORIES = ["Painkillers", "Antibiotics", "Vitamins", "Cardiovascular", "Diabetes", "Allergy", "Gastrointestinal"];

const generateMedicine = (id, status) => {
    const nameBase = MEDICINE_NAMES[Math.floor(Math.random() * MEDICINE_NAMES.length)];
    const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    const strength = [250, 500, 10, 20, 50, 100][Math.floor(Math.random() * 6)] + "mg";

    let qty, expiryDate;
    const now = new Date();

    if (status === 'expired') {
        qty = Math.floor(Math.random() * 100) + 1;
        // Date in the past (last year)
        const pastDate = new Date(now.getFullYear() - 1, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
        expiryDate = pastDate.toISOString().split('T')[0];
    } else if (status === 'lowstock') {
        qty = Math.floor(Math.random() * 10) + 1; // 1 to 10
        // Date in future
        const futureDate = new Date(now.getFullYear() + Math.floor(Math.random() * 3) + 1, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
        expiryDate = futureDate.toISOString().split('T')[0];
    } else {
        qty = Math.floor(Math.random() * 400) + 20; // 20 to 420
        // Date in future
        const futureDate = new Date(now.getFullYear() + Math.floor(Math.random() * 3) + 1, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
        expiryDate = futureDate.toISOString().split('T')[0];
    }

    return {
        id: `MED-${1000 + id}`,
        name: `${nameBase} ${strength}`,
        batch: `#B-${Math.floor(1000 + Math.random() * 9000)}`,
        category: category,
        quantity: qty,
        expiryDate: expiryDate,
        price: (Math.random() * 50 + 2).toFixed(2),
        status: status === 'expired' ? 'Expired' : (qty <= 15 ? 'Low Stock' : 'In Stock')
    };
};

const medicines = [];
let idCounter = 1;

// Generate Expired
for (let i = 0; i < EXPIRED_COUNT; i++) {
    medicines.push(generateMedicine(idCounter++, 'expired'));
}

// Generate Low Stock
for (let i = 0; i < LOW_STOCK_COUNT; i++) {
    medicines.push(generateMedicine(idCounter++, 'lowstock'));
}

// Generate Normal
for (let i = 0; i < NORMAL_COUNT; i++) {
    medicines.push(generateMedicine(idCounter++, 'normal'));
}

// Shuffle array
for (let i = medicines.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [medicines[i], medicines[j]] = [medicines[j], medicines[i]];
}

// Write to file
const outputPath = path.join(__dirname, 'data', 'medicines.json');
fs.writeFileSync(outputPath, JSON.stringify(medicines, null, 2));

console.log(`Generated ${medicines.length} medicines at ${outputPath}`);
