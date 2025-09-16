const { connectDb, getDb } = require('../db');

let db;
connectDb((err) => {
    if (!err) {
        db = getDb();
    }
});

class ProductService {
    async getProducts({ search, minPrice, maxPrice, sort, page, limit }) {
        const filter = {};
        if (search) {
            filter.name = { $regex: search, $options: 'i' };
        }
        if (minPrice !== null && minPrice !== '' && !isNaN(minPrice)) {
            filter.price = { ...filter.price, $gte: parseFloat(minPrice) };
        }
        if (maxPrice !== null && maxPrice !== '' && !isNaN(maxPrice)) {
            filter.price = { ...filter.price, $lte: parseFloat(maxPrice) };
        }
        
        let cursor = db.collection('products').find(filter);

        if (sort === 'priceMin') {
            cursor = cursor.sort({ price: 1 });
        } else if (sort === 'priceMax') {
            cursor = cursor.sort({ price: -1 });
        }

        const totalCount = await db.collection('products').countDocuments(filter);

        const skip = (page - 1) * limit;
        cursor = cursor.skip(skip).limit(limit);

        const products = await cursor.toArray();

        return {
            products,
            totalCount
        };
    };
}

module.exports = {
    ProductService
};
