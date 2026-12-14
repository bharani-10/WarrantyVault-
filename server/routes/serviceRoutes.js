const router = require('express').Router();
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const { getServices, addService, updateService, deleteService } = require('../controllers/serviceController');

const serviceValidation = [
  body('serviceDate').isISO8601().toDate().withMessage('Enter a valid service date'),
  body('serviceCenter').trim().notEmpty().withMessage('Service center is required'),
  body('serviceDescription').trim().notEmpty().withMessage('Service description is required'),
  body('serviceCost').isFloat({ min: 0 }).withMessage('Service cost cannot be negative'),
];

router.use(auth);
router.get('/products/:id/services', getServices);
router.post('/products/:id/services', serviceValidation, validate, addService);
router.put('/services/:id', serviceValidation, validate, updateService);
router.delete('/services/:id', deleteService);

module.exports = router;
