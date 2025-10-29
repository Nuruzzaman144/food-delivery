import { connectionStr } from "@/app/lib/db";
import { foodSchema } from "@/app/models/foodsMode";
import { restaurantSchema } from "@/app/models/restaurantModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const { id } = await params;

  console.log(id);
  await mongoose.connect(connectionStr);
  const details = await restaurantSchema.findOne({ _id: id });
  const foodItem = await foodSchema.find({
    resto_id: id,
  });
  return NextResponse.json({ success: true, details,foodItem });
}
