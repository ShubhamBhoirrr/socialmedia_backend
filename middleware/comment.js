const commentMiddleware = (req, res, next) => {
  const { text, postId } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ message: 'Comment text is required' });
  }

  if (!postId) {
    return res.status(400).json({ message: 'Post ID is required' });
  }

  next();
};

module.exports = commentMiddleware;
