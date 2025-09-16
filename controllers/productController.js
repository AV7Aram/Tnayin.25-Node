class ProductController {
    async getProducts(req, res) {
        try {
            const {
                search = '',
                minPrice = null,
                maxPrice = null,
                sort = '',
                page = 1,
                limit = 10
            } = req.query;

            const numericPage = parseInt(page) || 1;
            const numericLimit = parseInt(limit) || 10;

            const { products, totalCount } = await req.app.locals.services.prod.getProducts({
                search,
                minPrice,
                maxPrice,
                sort,
                page: numericPage,
                limit: numericLimit
            });

            const totalPages = Math.ceil(totalCount / numericLimit);

            res.render('index', {
                products,
                currentPage: numericPage,
                totalPages,
                totalCount,
                search,
                minPrice,
                maxPrice,
                sort,
                limit: numericLimit
            });
        } catch (err) {
            console.error("error:", err);
        }
    };
}

module.exports = {
    ProductController
};
