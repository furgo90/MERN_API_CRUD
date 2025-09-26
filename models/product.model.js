import { Schema, model } from "mongoose";

const ProductSchema = new Schema(
   {
      name: {
         type: String,
         require: [true, "Please enter product name"],
      },
      quantity: {
         type: Number,
         require: [true, "Please enter the quantity"],
         default: 0,
      },
      price: {
         type: Number,
         require: true,
         default: 0,
      },
      image: {
         type: String,
         require: false,
      },
   },
   {
      timestamps: true,
   }
);

const Product = model("Poduct", ProductSchema);

export default Product;
