import { Order } from "../model/Order.js";
import sendMail from "../utils/sendEmail.js";

export const createOrder = async (req, res) => {
    try {
        
        const { items, totalAmount, address, paymentId } = req.body
        
        
        if (!items || !totalAmount || !address || !paymentId) {
            return res.status(400).json({
               message:'Invalid order data',
           })
        }
        

        const order = await Order.create({ user:req.user._id,items, totalAmount, address,paymentId })
        
        if (!order) {
            return res.status(400).json({
                success: false,
                message:"provide all details"
            })
        }

         
        
        await sendMail(req.user.email,"Order created",'Your order has been created successfully',)
         
        res.status(202).json({
            success:true,
            message: 'Order created successfully',
            order
        })



         

    } catch (error) {
        console.log(error);
        
        
        res.status(500).json({
              message:"Error creating order"
          })

    }
}


export const myOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).populate('items.productId', 'name price')
        res.json(orders)
    } catch (error) {
        res.status(500).json({message:'Error fetching orders',error})
    }
}


export const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({}).populate('user', 'id name').populate('items.productId', 'name:price')
        res.json(orders)
    } catch (error) {
        console.log(error);
        
        res.status(500).json({message:'Error fetching',error})
    }
}


export const  updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.id)
        
        if (order) {
            order.status = status
            await order.save()
            res.json({message:'Order status updated',order})
        }
        else {
            res.status(404).json({message:'Order not found'})
        }


    } catch (error) {
        res.status(500).json({message:'Error updating order status',error})
    }
}




   
