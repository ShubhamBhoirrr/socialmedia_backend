const Comment = require('../models/Comment');

const createComment = async (req, res) => {
  const { text, postId } = req.body;
  const comment = await Comment.create({ text, post: postId, user: req.user._id });
  res.status(201).json(comment);
};

const getCommentsForPost = async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId }).populate('user', 'name avatar');
  res.json(comments);
};

const deleteComment = async (req, res) => {
  const comment = await Comment.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!comment) return res.status(404).json({ message: 'Comment not found or not owned by you' });
  res.json({ message: 'Comment deleted' });
};

module.exports = {
  createComment,
  getCommentsForPost,
  deleteComment,
};
