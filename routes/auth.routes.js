const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const authController = require("../controllers/auth.controller");
const { authLimiter } = require("../middleware/rateLimiters");

const { isAdmin, isRestaurant } = require("../middleware/userRoles");

router.post("/sign-up", authController.signUp);

router.post("/sign-in", authLimiter, authController.signIn);

router.get("/me", verifyToken, authController.verifyUser);

router.get("/", verifyToken, authController.verifyRestaurant);

module.exports = router;
