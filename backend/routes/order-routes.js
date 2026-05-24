import express from "express"
import { protect } from "../middleware/auth.middleware.js"
import { admin } from "../middleware/admin.middleware.js"
import { createOrder, getOrders, myOrders, updateOrderStatus } from "../controllers/order.controller.js"

const router = express.Router()

router.route('/').post(protect, createOrder).get(protect, admin, getOrders)
router.route("/myorders").get(protect,myOrders)
router.route('/:id/status').put(protect, admin, updateOrderStatus)

export default router