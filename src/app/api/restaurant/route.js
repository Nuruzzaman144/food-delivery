import { NextResponse } from "next/server";
import mongoose from "mongoose";


import { connectionStr } from "@/app/lib/db";

import { restaurantSchema } from "@/app/models/restaurantModel"; 




export async function GET() {
  try {
    await mongoose.connect(connectionStr);
    const data = await restaurantSchema.find();
    return NextResponse.json({data}, { status: 200 });
  } catch (err) {
     console.error("API /api/restaurant Error:", err);
        return NextResponse.json({ error: err.message }, { status: 500 });
  }
}



export async function POST(request) {
     let payload=await request.json();
     await mongoose.connect(connectionStr);
     let result;
     let success=false;


     if(payload.login){
          //use it for login  data theke find kore login korte dibe match hole
          result=await restaurantSchema.findOne({email:payload.email,password:payload.password});


          if(result){
               success=true;
          }
     }else{
          //use it for sign up
     const restaurant=await new restaurantSchema(payload)
      result=await restaurant.save();
      if(result){
          success=true;
      }
     }


    
     return NextResponse.json({result, success});
     
}