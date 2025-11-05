import express from "express";
import { getCartItems } from "../models/cartModel.js";

const router = express.Router();

router.get("/:userId", async (req, res) => {
  const cart = await getCartItems(req.params.userId);
  res.json(cart);
});

export default router;
