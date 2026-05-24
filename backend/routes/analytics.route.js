import express from "express"
import { protect } from "../middleware/auth.middleware.js"
import { admin } from "../middleware/admin.middleware.js"
import { getAdminStats } from "../controllers/analytics.controller.js"

const router = express.Router()

router.post("/", protect, admin, getAdminStats)


export default router