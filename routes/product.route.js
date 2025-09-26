import express from "express";
import {
   getProducts,
   getProduct,
   createProduct,
   deleteProduct,
   updateProduct,
} from "../controllers/product.controller.js";

const router = express.Router();

// create
router.post("/", createProduct);

// readAll
router.get("/", getProducts);

// readOne
router.get("/:id", getProduct);

// updateOne
router.put("/:id", updateProduct);

// delete
router.delete("/:id", deleteProduct);

export default router;
