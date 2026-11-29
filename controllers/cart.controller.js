const Cart = require("../models/Cart");

async function createCart(req, res) {
  try {
    const createCart = await Cart.create({
      user: req.user._id,
      menuItems: req.body.menuItems,
      total: req.body.total,
    });
    res.status(201).json(201);
  } catch (error) {
    console.log(error);
  }
}
/*
async function updatedCart(req, res) {
  try {
    const updatedCart = await Cart.findByIdAndUpdate(req.params.cartId, {
      user: req.user._id,
      menuItems: req.body.menuItems,
      total: req.body.total,
    });
  } catch (error) {}
}
async function deletedCart(req, res) {
  try {
    const deletedCart = await Cart.findByIdAndDelete(req.params.cartId);

    res.status(200).json({ message: "Entry deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: err.message });
  }
}

async function getCart(req, res) {
  try {
    const findCart = await Cart.findById(req.params.cartId);

    res.status(200).json({ hoot: oneHoot, comments: comments });
  } catch (err) {}
}
  */
module.exports = { createCart };
