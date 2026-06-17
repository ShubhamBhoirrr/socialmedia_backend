const express = require('express');
const { getCurrentUser, updateProfile, deleteUser } = require('../controller/userController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/me', authMiddleware, getCurrentUser);
router.put('/me', authMiddleware, updateProfile);
router.delete('/me', authMiddleware, deleteUser);

module.exports = router;
