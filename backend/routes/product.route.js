import { Router } from "express";
import { login, logout, register,getUser} from "../controllers/auth.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { admin } from "../middleware/admin.middleware.js";

const router = Router()

router.route('/').get(getProducts).post(protect, admin, createProduct)
router.route('/:id').get(getProductById).put(protect,admin,updateProduct).delete(protect,admin,updateProduct)



export default router