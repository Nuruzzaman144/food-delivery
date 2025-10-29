import { connectionStr } from "@/app/lib/db";
import { userSchema } from "@/app/models/userMode";
import mongoose from "mongoose";
import { NextResponse } from 'next/server';



export async function POST(request) {

    let payload=await request.json();
    let success =true;


    await mongoose.connect(connectionStr);
    let user=await userSchema(payload);

    let result=await user.save();



    if(result){
        success=true;

    }
    return NextResponse.json({success,result})

    
}