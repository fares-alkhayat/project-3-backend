const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const authController = require('../controllers/auth.controller')
const reviewController = require('../controllers/review.controller')
const restaurantController = require('../controllers/restaurant.controller')
const menuItemController = require('../controllers/menuItem.controller')

const { isAdmin, isRestaurant } = require("../middleware/userRoles");

router.get('/:restaurantID/', menuItemController.getAllDishes)

router.get('/:restaurantID/:dishID', menuItemController.getOneDish)

router.post('/:restaurantID', verifyToken, isRestaurant, menuItemController.createDish)

router.put('/:restaurantID/:dishID', verifyToken, isRestaurant, menuItemController.editDish)

router.delete('/:restaurantID/:dishID', verifyToken, isRestaurant, menuItemController.deleteDish)

module.exports = router;