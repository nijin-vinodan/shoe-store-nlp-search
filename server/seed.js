const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/shoe-store')
    .then(() => console.log('MongoDB Connected for Seeding'))
    .catch(err => console.log(err));

const seedProducts = [
    {
        name: "Nike Air Max 90",
        brand: "Nike",
        price: 120,
        sizes: [7, 8, 9, 10, 11],
        imageUrl: "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/wzitsrb4oucx9xlrr7bf/air-max-90-mens-shoes-6n3vKB.png",
        description: "Heritage style, everyday comfort."
    },
    {
        name: "Adidas Ultraboost Light",
        brand: "Adidas",
        price: 190,
        sizes: [6, 7, 8, 9, 10],
        imageUrl: "https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/2d9f6479707248168270af9500ea1e66_9366/Ultraboost_Light_Running_Shoes_Black_HQ6339_01_standard.jpg",
        description: "Experience epic energy with the new Ultraboost Light."
    },
    {
        name: "Puma RS-X Efekt",
        brand: "Puma",
        price: 110,
        sizes: [8, 9, 10, 11, 12],
        imageUrl: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/390717/01/sv01/fnd/IND/fmt/png/RS-X-Efekt-Arch-Remix-Sneakers",
        description: "The RS-X returned for a new generation of consumers."
    },
    {
        name: "Nike Dunk Low Retro",
        brand: "Nike",
        price: 110,
        sizes: [7, 8, 9, 10, 11, 12],
        imageUrl: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b1bcbca4-e853-4df7-b329-5be3c61ee057/dunk-low-retro-mens-shoes-njHwD3.png",
        description: "Created for the hardwood but taken to the streets."
    },
    {
        name: "New Balance 574 Core",
        brand: "New Balance",
        price: 90,
        sizes: [7, 8, 9, 10],
        imageUrl: "https://nb.scene7.com/is/image/NB/ml574evg_nb_02_i?$pdpflexf2$",
        description: "The most New Balance shoe ever."
    },
    {
        name: "Adidas Samba OG",
        brand: "Adidas",
        price: 100,
        sizes: [6, 7, 8, 9, 10, 11],
        imageUrl: "https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/755c4bbdd7614d649174aq500160b731_9366/Samba_OG_Shoes_White_B75806_01_standard.jpg",
        description: "Born on the pitch, worn on the street."
    }
];

const seedDB = async () => {
    try {
        await Product.deleteMany({});
        await Product.insertMany(seedProducts);
        console.log("Database Seeded Successfully");
    } catch (err) {
        console.error(err);
    } finally {
        mongoose.connection.close();
    }
};

seedDB();
