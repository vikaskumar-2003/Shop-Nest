import express from 'express'

const router = express.Router()

router.post('/order', createOrder)
router.post("/verify",verifyPayment)
