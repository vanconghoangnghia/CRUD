const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const userController = require('../controllers/userController');
const categoryController = require('../controllers/categoryController');

// Apply auth middleware to all protected routes
router.use(authMiddleware);

// ===== USER ROUTES =====
router.post('/users', userController.createUser);
router.get('/users', userController.getAllUsers);
router.get('/users/trash/deleted', userController.getDeletedUsers);
router.put('/users/:id', userController.updateUser);
router.patch('/users/:id/toggle-status', userController.toggleUserStatus);
router.delete('/users/:id', userController.deleteUser);
router.patch('/users/:id/restore', userController.restoreUser);

// ===== CATEGORY ROUTES =====
router.post('/categories', categoryController.createCategory);
router.get('/categories', categoryController.getAllCategories);
router.get('/categories/trash/deleted', categoryController.getDeletedCategories);
router.put('/categories/:id', categoryController.updateCategory);
router.patch('/categories/:id/toggle-status', categoryController.toggleCategoryStatus);
router.delete('/categories/:id', categoryController.deleteCategory);
router.patch('/categories/:id/restore', categoryController.restoreCategory);

module.exports = router;
