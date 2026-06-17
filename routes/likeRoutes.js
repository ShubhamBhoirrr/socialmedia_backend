const express = require('express');
const { likePost, unlikePost, getLikesForPost } = require('../controller/likeController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/:postId', authMiddleware, likePost);
router.delete('/:postId', authMiddleware, unlikePost);
router.get('/:postId', authMiddleware, getLikesForPost);

module.exports = router;
