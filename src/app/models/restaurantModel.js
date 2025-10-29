import mongoose from "mongoose";

const restaurantModel = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  contact: String,
  address: String,
  city: String,

});

// Prevent model overwrite on hot reload
export const restaurantSchema =
  mongoose.models.restaurants || mongoose.model("restaurants", restaurantModel);
