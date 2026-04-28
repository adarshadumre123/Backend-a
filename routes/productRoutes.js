import express from 'express'
import { createProduct, deleteProduct, getAllProducts, updateProduct } from '../controllers/productController.js';
import userAuth from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/products',userAuth,createProduct)
router.get('/get-product',getAllProducts)
router.put('/update-product/:id',userAuth,updateProduct)
router.post('/delete-product/:id',userAuth,deleteProduct)

export default router