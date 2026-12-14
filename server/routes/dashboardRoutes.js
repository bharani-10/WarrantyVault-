const router = require('express').Router();
const auth = require('../middleware/auth');
const { stats, recentProducts, expiringProducts } = require('../controllers/dashboardController');

router.use(auth);
router.get('/stats', stats);
router.get('/recent-products', recentProducts);
router.get('/expiring-products', expiringProducts);

module.exports = router;
