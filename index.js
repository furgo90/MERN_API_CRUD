import express, { json } from "express";
import "dotenv/config";
import connectDB from "./db/db.js";
import cors from "cors";
import productRouter from "./routes/product.route.js";

const app = express();
const PORT = 3000;

// Midllewares
app.use(express.json());
app.use(cors());
app.use("/api/products", productRouter);

app.listen(PORT, () => {
   console.log("Server running in PORT !", PORT);
});

connectDB();
