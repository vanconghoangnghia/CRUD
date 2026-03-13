const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const categoryController = require('../controllers/categoryController');

// ===== USER ROUTES =====
// Public routes
router.post('/login', userController.login);
router.get('/users', userController.getActiveUsers);
router.get('/users/:id', userController.getUserById);

// ===== CATEGORY ROUTES =====
// Public routes
router.get('/categories', categoryController.getActiveCategories);
router.get('/categories/:id', categoryController.getCategoryById);

module.exports = router;
