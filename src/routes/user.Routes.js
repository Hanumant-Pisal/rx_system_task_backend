const router = require('express').Router();
const authMiddleware = require('../middlewares/auth.Middleware');
const { handleChangePassword } = require('../controllers/user.Controller');

router.patch('/me/password', authMiddleware, handleChangePassword);

module.exports = router;
