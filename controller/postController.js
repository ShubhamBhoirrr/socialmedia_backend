const Post = require('../models/Post');

const createPost = async (req, res) => {
  const { content, image, tags } = req.body;
  const post = await Post.create({ user: req.user._id, content, image, tags });
  res.status(201).json(post);
};

const getPosts = async (req, res) => {
  const posts = await Post.find().populate('user', 'name avatar').sort({ createdAt: -1 });
  res.json(posts);
};

const getPostById = async (req, res) => {
  const post = await Post.findById(req.params.id).populate('user', 'name avatar');
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json(post);
};

const updatePost = async (req, res) => {
  const post = await Post.findOne({ _id: req.params.id, user: req.user._id });
  if (!post) return res.status(404).json({ message: 'Post not found or not owned by you' });
  post.content = req.body.content ?? post.content;
  post.image = req.body.image ?? post.image;
  post.tags = req.body.tags ?? post.tags;
  await post.save();
  res.json(post);
};

const deletePost = async (req, res) => {
  const post = await Post.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!post) return res.status(404).json({ message: 'Post not found or not owned by you' });
  res.json({ message: 'Post deleted' });
};

module.exports = {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
};
