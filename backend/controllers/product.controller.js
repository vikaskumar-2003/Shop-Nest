import cloudinary from "../config/cloudinary"
import { Product } from "../model/Product"




 const getProducts = async (req, res) => {
    try {
        
        const products = await Product.find({})
        res.json(products)


    } catch (error) {
        res.status(500).json({
            message:'Server error'
        })
    }
    
}

const getProductsById = async (req, res) => {
    try {
        
        const products = await Product.find({})
        res.json(products)


    } catch (error) {
        res.status(500).json({
            message:'Server error'
        })
    }
    
}

