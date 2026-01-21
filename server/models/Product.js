const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    brand: { type: String, required: true },
    price: { type: Number, required: true },
    sizes: [{ type: Number }], // Array of available sizes
    imageUrl: { type: String },
    description: { type: String }
});

module.exports = mongoose.model('Product', ProductSchema);
