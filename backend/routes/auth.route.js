import { Router } from "express";
import { login, logout, register,getUser} from "../controllers/auth.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { admin } from "../middleware/admin.middleware.js";

const router = Router()

router.post("/register",register )

router.post("/login", login)

router.get("/users",protect,admin, getUser)

router.post("/logout", logout)

//verify



export default router
