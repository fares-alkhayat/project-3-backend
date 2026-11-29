const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");


router.post('/', verifyToken)

module.exports = router;
