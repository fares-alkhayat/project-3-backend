const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const adminController = require('../controllers/admin.controller')
const { isAdmin, isRestaurant } = require("../middleware/userRoles");

router.put('/approve/:restaurantID', verifyToken, isAdmin, adminController.approveRestaurant)

router.put('/disapprove/:restaurantID', verifyToken, isAdmin, adminController.dissApproveRestaurant)

router.put('/delete/:userID', verifyToken, isAdmin, adminController.deleteUser)

router.put('/restore/:userID', verifyToken, isAdmin, adminController.approveUser)

/* router.post('/category/:categoryID', verifyToken, isAdmin, adminController.createCategory)

router.put('/category/:categoryID', verifyToken, isAdmin, adminController.editCategory)

router.delete('/category/:categoryID', verifyToken, isAdmin, adminController.deleteCategory) */

module.exports = router;
