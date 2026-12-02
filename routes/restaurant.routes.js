const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const reviewController = require('../controllers/review.controller')
const restaurantController = require('../controllers/restaurant.controller')

const { isAdmin, isRestaurant, isUser } = require("../middleware/userRoles");

// review routes
router.get('/:restaurantID/review/', reviewController.getAllReviews)

router.get('/:restaurantID/review/:reviewID', reviewController.getOneReview)

router.post('/:restaurantID/review', verifyToken, reviewController.createReview)

// restaurant routes
router.post('/', verifyToken, restaurantController.createRestaurant)

router.put('/:restaurantID', verifyToken, isRestaurant, restaurantController.editResturant)

router.get('/', restaurantController.getAllRestaurants)

router.get('/category', verifyToken, isRestaurant, restaurantController.getCategories)


router.get('/:restaurantID', verifyToken, restaurantController.getOneRestaurant)

router.delete('/:restaurantID', verifyToken, isRestaurant, restaurantController.deleteRestaurant)

module.exports = router;