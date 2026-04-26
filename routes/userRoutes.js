const express = require('express');
const router = express.Router();
const userController = require('../config/controllers/userController');
const authMiddleware = require('../config/middleware/auth');

router.get('/', authMiddleware, userController.getUsers);
router.post('/', userController.createUser);
router.post('/login', userController.loginUser);
router.post('/update/:id', authMiddleware, userController.updateUser);
router.delete('/:id', authMiddleware, userController.deleteUser);

module.exports = router;