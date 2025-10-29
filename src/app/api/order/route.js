import { connectionStr } from "@/app/lib/db";
import { orderSchema } from "@/app/models/orderModel";
import { restaurantSchema } from "@/app/models/restaurantModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";


export async function POST(request) {


     const payload=await request.json();

     await mongoose.connect(connectionStr);

     let success=false;
     const orderObje=new orderSchema(payload);
     const result=await orderObje.save();

     if(result){
        success =true;

     }

     return NextResponse.json({result,success})
    
}




export async function GET(request) {

   const userId=request.nextUrl.searchParams.get("id");
   await mongoose.connect(connectionStr);

   
   let result =await orderSchema.find({user_id:userId}) ;
   let success=false;

   if(result){
     
      let restodata= await Promise.all(
         result.map(async (item)=>{
        let restoInfo={};
         restoInfo.data= await restaurantSchema.findOne({_id:item.resto_id})
         restoInfo.amount=item.amount;
         restoInfo.status=item.status;
         return restoInfo;
      })
      )
      result=restodata;
       success=true;
   }
   return NextResponse.json({result,success})



   
}