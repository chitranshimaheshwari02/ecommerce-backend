import express from "express";
import { getAllProducts } from "../models/productModel.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const products = await getAllProducts();
  res.json(products);
});

export default router;
