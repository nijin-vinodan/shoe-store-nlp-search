const fs = require('fs');
const path = require('path');

const getProducts = () => {
    try {
        const filePath = path.join(__dirname, '../products.json');
        console.log("Reading products from:", filePath);
        const data = fs.readFileSync(filePath, 'utf8');
        const parsed = JSON.parse(data);
        console.log("Total products read:", parsed.length);
        return parsed;
    } catch (err) {
        console.error("Error reading products.json:", err);
        return [];
    }
};

const getAllProducts = (filters) => {
    const { q, brand, size, sort } = filters;
    let products = getProducts();

    // Search by name
    if (q) {
        products = products.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));
    }

    // Filter by Brand (Multi-select)
    if (brand) {
        const brands = brand.toLowerCase().split(',');
        products = products.filter(p => brands.includes(p.brand.toLowerCase()));
    }

    // Filter by Size (Multi-select)
    if (size) {
        const sizes = size.split(',').map(Number);
        products = products.filter(p => p.sizes.some(s => sizes.includes(s)));
    }

    // Sorting
    if (sort === 'asc') {
        products.sort((a, b) => a.price - b.price);
    } else if (sort === 'desc') {
        products.sort((a, b) => b.price - a.price);
    }

    return products;
};

module.exports = {
    getAllProducts
};
