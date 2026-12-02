const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const adminController = require('../controllers/admin.controller')
const { isAdmin, isRestaurant } = require("../middleware/userRoles");

router.put('/approve/:restaurantID', verifyToken, isAdmin, adminController.approveRestaurant)

router.put('/disapprove/:restaurantID', verifyToken, isAdmin, adminController.dissApproveRestaurant)

router.put('/delete/:userID', verifyToken, isAdmin, adminController.deleteUser)

router.put('/restore/:userID', verifyToken, isAdmin, adminController.approveUser)

router.get('/users', verifyToken, isAdmin, adminController.getAllUsers)

router.get('/restaurants', verifyToken, isAdmin, adminController.getAllRestaurants)

module.exports = router;
