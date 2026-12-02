const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const cartController = require("../controllers/cart.controller");

router.post("/", verifyToken, cartController.createCart);
router.put("/", verifyToken, cartController.editCart);
router.get("/", verifyToken, cartController.getCart);
router.put("/:menuItem", verifyToken, cartController.addItemToCart);
router.delete("/:cartId", verifyToken, cartController.deleteOneItemCart);
router.delete("/:cartId/all", verifyToken, cartController.deleteCart);

module.exports = router;
