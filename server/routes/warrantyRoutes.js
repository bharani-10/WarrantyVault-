const router = require('express').Router();
const auth = require('../middleware/auth');
const warranties = require('../controllers/warrantyController');

router.use(auth);
router.get('/', warranties.allWarranties);
router.get('/active', warranties.activeWarranties);
router.get('/expiring', warranties.expiringWarranties);
router.get('/expired', warranties.expiredWarranties);

module.exports = router;
