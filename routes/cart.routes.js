const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const cartController = require('../controllers/cart.controller')

router.post('/', verifyToken, cartController.createCart)

router.put('/', verifyToken, cartController.editCart)

module.exports = router;
