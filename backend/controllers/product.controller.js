import cloudinary from "../config/cloudinary.js"
import { Product } from "../model/Product.js"




 export const getProducts = async (req, res) => {
    try {
        
        const products = await Product.find({})
        res.json(products)


    } catch (error) {
        res.status(500).json({
            message:'Server error'
        })
    }
    
}

export const getProductsById = async (req, res) => {
    try {
        
        const products = await Product.findById(req.params.id)
        if (products) {
            res.json(products)
            
        }
        else {
            res.status(404).json({message:"Product not found"})
        }


    } catch (error) {
        console.log(error);
        
        res.status(500).json({
            message:'Server error'
        })
    }
    
}

export const createProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body
        let imageUrl = ''
        
        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path)    
            imageUrl=result.secure_url
        }

        const product = new Product({
            name,
            description,
            price,
            category,
            stock,
            imagesUrl:imageUrl
        })
        
     
        const savedProduct = await product.save()
        res.status(201).json(savedProduct)
      


    } catch (error) {
        console.log(error);
        
        res.status(500).json({message:'Server Error'})
    }
}



export const updateProduct = async (req, res) => {
    try {
        
        const { name, description, price, category, stock } = req.body 
        const product = await Product.findById(req.params.id)
        
        

        if (product) {
            product.name = name || product.name
            product.description = description || product.description
            product.price = price || product.price
            product.category = category || product.category
            product.stock = stock || product.stock
            
            if (req.file) {
                const result = await cloudinary.uploader.upload(req.file.path)
                console.log(result);
                product.imagesUrl = result.secure_url
                
            }

            const updatedProduct = await product.save()
            res.json(updatedProduct)
           
        }
        else {

            res.status(404).json({message:'product not found'})
        }

    } catch (error) {
        console.log(error);
        
        
        res.status(500).json({message:"Server error"})
       

    }
}

const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
        
        if (product) {
            await product.deleteOne()
            res.status(200).json({message:'product removed'})
        }
        else {
            res.status(404).json({message:'Product not found'})
        }

    } catch (error) {
        res.status(500).json({message:'Server error'})
    }
}


    



