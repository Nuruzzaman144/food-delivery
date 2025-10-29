import mongoose, { mongo } from "mongoose";


const orderModel=new mongoose.Schema({
    user_id:mongoose.Schema.Types.ObjectId,
    fooditem_id:String,
    resto_id:mongoose.Schema.Types.ObjectId,
    delivery_Boy:mongoose.Schema.Types.ObjectId,
    status:String,
    amount:String
   

})


export const orderSchema=mongoose.models.order || mongoose.model("order",orderModel)
