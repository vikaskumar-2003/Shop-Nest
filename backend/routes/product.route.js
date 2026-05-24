import { Router } from "express";
import { login, logout, register,getUser} from "../controllers/auth.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { admin } from "../middleware/admin.middleware.js";
import multer from "multer"
import { createProduct, getProducts, getProductsById, updateProduct } from "../controllers/product.controller.js";

const upload=multer({dest:'uploads/'})
const router = Router()

router.route('/').get(getProducts).post(protect, admin,upload.single('image'), createProduct)

router.route('/:id').get(getProductsById).put(protect,admin,upload.single('image'),updateProduct).delete(protect,admin,updateProduct)



export default router