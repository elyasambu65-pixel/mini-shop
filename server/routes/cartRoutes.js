import express from "express";
import CartModel from "../models/cart.js"

const router = express.Router()
// GET all cart items for a user
router.get('/getCart/:userId', async (req, res) => {
  try {
    const userId = req.params.userId;
    const items = await CartModel.find({ userId });
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// POST add item to cart
router.post('/addToCart', async (req, res) => {

  console.log(req.body);
  
  try {
    const { userId, productId, name, price } = req.body;
    // Check if item already exists in cart
    const existing = await CartModel.findOne({ userId, productId });
    if (existing) {
      existing.quantity += 1;
      await existing.save();
      return res.json(existing);
    }
    // Otherwise, create new cart item
    const cartItem = new CartModel({ userId, productId, name, price, quantity: 1 });
    await cartItem.save();
    return res.json(cartItem);
  } catch (error) {
    console.log(error.message)
    res.status(500).json({ message: error.message });
  }
});
export default router;