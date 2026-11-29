const router = require("express").Router();
const cartController = require("../controllers/cart.controller");
const verifyToken = require("../middleware/verifyToken");

router.post("/", verifyToken, cartController.createCart);

module.exports = router;
