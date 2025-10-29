import { connectionStr } from "@/app/lib/db";
import { restaurantSchema } from "@/app/models/restaurantModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET() {


   
    await mongoose.connect(connectionStr);
    let result=await restaurantSchema.find();


   
    // result=[... new Set(result.map((item)=>item))]
    //  result = result.filter(item => item !== null && item !== undefined);

    result=result.map((item)=>item.city.charAt(0).toUpperCase()+ item.city.slice(1));

//     result = result
//    .filter(item => item.city) // remove null/undefined
//   .map(item => {
//       const city = item.city.trim().toLowerCase();
//       return city.charAt(0).toUpperCase() + city.slice(1);
//   });
   
     return NextResponse.json({success:true,result})


    
}