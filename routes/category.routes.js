const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const authController = require('../controllers/auth.controller')
const reviewController = require('../controllers/review.controller')
const restaurantController = require('../controllers/restaurant.controller')
const menuItemController = require('../controllers/menuItem.controller')
const categoryController = require('../controllers/category.controller')

const { isAdmin, isRestaurant } = require("../middleware/userRoles");

router.get('/:categoryID', categoryController.getCategory)

router.post('/', verifyToken, isAdmin, categoryController.createCategory)

router.put('/:categoryID', verifyToken, isAdmin, categoryController.editCategory)

router.delete('/:categoryID', verifyToken, isAdmin, categoryController.deleteCategory)

module.exports = router;