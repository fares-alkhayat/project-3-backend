const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const menuItemController = require('../controllers/menuItem.controller')

const { isAdmin, isRestaurant } = require("../middleware/userRoles");

router.get('/:restaurantID/:menuItemID', menuItemController.getOneDish)

router.post('/:restaurantID', verifyToken, isRestaurant, menuItemController.createDish)

router.put('/:restaurantID/:menuItemID', verifyToken, isRestaurant, menuItemController.editDish)

router.delete('/:restaurantID/:menuItemID', verifyToken, isRestaurant, menuItemController.deleteDish)

module.exports = router;