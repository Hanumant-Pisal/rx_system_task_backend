const router = require('express').Router();
const authMiddleware = require('../middlewares/auth.Middleware');
const { allowRoles } = require('../middlewares/role.Middleware');
const { handleUpsertRating } = require('../controllers/rating.controller');


router.put('/:storeId', authMiddleware, allowRoles('user'), handleUpsertRating);

module.exports = router;
