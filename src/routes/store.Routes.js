const router = require('express').Router();
const authMiddleware = require('../middlewares/auth.Middleware');
const { allowRoles } = require('../middlewares/role.Middleware');
const {
  handleUserStoreList,
  handleGetStoreById,
  handleOwnerStore,
  handleOwnerStoreRatings,
  handleOwnerStoresList
} = require('../controllers/store.Controller');


router.get('/', authMiddleware, allowRoles('user', 'admin', 'owner'), handleUserStoreList);


router.get('/:id', authMiddleware, allowRoles('user', 'admin', 'owner'), handleGetStoreById);


router.get('/owner/me/store', authMiddleware, allowRoles('owner'), handleOwnerStore);

router.get('/owner/me/ratings', authMiddleware, allowRoles('owner'), handleOwnerStoreRatings);
router.get('/owner/me/stores', authMiddleware, allowRoles('owner'), handleOwnerStoresList);

module.exports = router;
