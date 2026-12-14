const router = require('express').Router();
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const upload = require('../middleware/upload');
const { listProducts, getProduct, createProduct, updateProduct, deleteProduct, uploadInvoice, downloadInvoice } = require('../controllers/productController');

const productValidation = [
  body('productName').trim().notEmpty().withMessage('Product name is required'),
  body('brand').trim().notEmpty().withMessage('Brand is required'),
  body('category').isIn(['Electronics', 'Home Appliances', 'Mobile Phones', 'Laptops', 'Furniture', 'Accessories', 'Other']).withMessage('Choose a valid category'),
  body('purchaseDate').isISO8601().toDate().custom((value) => value <= new Date()).withMessage('Purchase date cannot be in the future'),
  body('warrantyDuration').isInt({ min: 1 }).withMessage('Warranty duration must be a positive number'),
  body('purchasePrice').isFloat({ min: 0 }).withMessage('Purchase price cannot be negative'),
];

router.use(auth);
router.get('/', listProducts);
router.get('/:id', getProduct);
router.post('/', upload.fields([{ name: 'productImage', maxCount: 1 }, { name: 'invoice', maxCount: 1 }]), productValidation, validate, createProduct);
router.put('/:id', upload.fields([{ name: 'productImage', maxCount: 1 }, { name: 'invoice', maxCount: 1 }]), productValidation, validate, updateProduct);
router.delete('/:id', deleteProduct);
router.post('/:id/invoice', upload.single('invoice'), uploadInvoice);
router.get('/:id/invoice', downloadInvoice);

module.exports = router;
