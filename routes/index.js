var express = require('express');
const { ProductController } = require('../controllers/productController');
const productController = new ProductController();
var router = express.Router();

/* GET home page. */
router.get('/', productController.getProducts);

module.exports = router;
