const productService = require('../services/productService');

const getAllProducts = (req, res) => {
    try {
        const filters = req.query;
        const products = productService.getAllProducts(filters);
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    getAllProducts
};
