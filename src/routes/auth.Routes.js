const router = require('express').Router();
const authMiddleware = require('../middlewares/auth.Middleware');
const { handleSignup, handleLogin, handleLogout, handleMe, handleRefresh } = require('../controllers/auth.Controllers');

router.post('/signup', handleSignup);
router.post('/login', handleLogin);
router.post('/logout', handleLogout);
router.get('/me', authMiddleware, handleMe);
router.post('/refresh', handleRefresh);

module.exports = router;
