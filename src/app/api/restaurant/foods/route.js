
import mongoose from "mongoose";
import { foodSchema } from "@/app/models/foodsMode";
import { connectionStr } from "@/app/lib/db";
import { NextResponse } from "next/server";


export async function POST(request) {


    let success=false;

    const payload=await request.json();
    await mongoose.connect(connectionStr);
    const food=await foodSchema(payload);
    const result =await food.save();

    if(result){
        success=true;
    }

    return NextResponse.json({result,success:true});

    
}