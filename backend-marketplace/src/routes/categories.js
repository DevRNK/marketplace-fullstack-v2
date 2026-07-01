const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category.controller');
const { authenticateToken, authorizeRoles } = require('../middlewares/auth.middleware');

router.get('/', categoryController.getAllCategories);
router.post('/', authenticateToken, authorizeRoles('ADMIN'), categoryController.createCategory);

module.exports = router;