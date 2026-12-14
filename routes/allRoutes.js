import express from 'express'
import {addProducts ,getProducts} from '../controllers/productController.js'
const router = express.Router()


router.post("/add", addProducts)
router.get("/get", getProducts)

export default router