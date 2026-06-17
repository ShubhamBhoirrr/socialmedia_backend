const Like = require('../models/Like');
const Post = require('../models/Post');

const likePost = async (req, res) => {
  const post = await Post.findById(req.params.postId);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  const existingLike = await Like.findOne({ post: post._id, user: req.user._id });
  if (existingLike) return res.status(400).json({ message: 'Already liked' });

  const like = await Like.create({ post: post._id, user: req.user._id });
  post.likesCount += 1;
  await post.save();
  res.status(201).json(like);
};

const unlikePost = async (req, res) => {
  const like = await Like.findOneAndDelete({ post: req.params.postId, user: req.user._id });
  if (!like) return res.status(404).json({ message: 'Like not found' });
  await Post.findByIdAndUpdate(req.params.postId, { $inc: { likesCount: -1 } });
  res.json({ message: 'Post unliked' });
};

const getLikesForPost = async (req, res) => {
  const likes = await Like.find({ post: req.params.postId }).populate('user', 'name avatar');
  res.json(likes);
};

module.exports = {
  likePost,
  unlikePost,
  getLikesForPost,
};
