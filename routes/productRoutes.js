const express = require('express');
const router = express.Router();
const {getProducts,createProduct,updateProduct,deleteProduct} = require('../controllers/productController');

// Route to get all products

router.get('/products', getProducts);
//route to create a product
router.post('/products', createProduct);
//route to update a product
router.put('/products/:id', updateProduct);
//route to delete a product
router.delete('/products/:id', deleteProduct);

module.exports = router;

