const express = require('express');
const { createComment, getCommentsForPost, deleteComment } = require('../controller/commentController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', authMiddleware, createComment);
router.get('/post/:postId', authMiddleware, getCommentsForPost);
router.delete('/:id', authMiddleware, deleteComment);

module.exports = router;
