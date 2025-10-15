const Post = require("../models/post");

// Liste tous les posts
exports.getAllPosts = async (req, res) => {
  const posts = await Post.find().sort({ date: -1 });
  res.render("index", { posts });
};

// Affiche un seul post
exports.getPostById = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).send("Post introuvable");
  res.render("post", { post });
};

// Formulaire de création
exports.getNewPostForm = (req, res) => {
  res.render("new-post");
};

// Crée un post
exports.createPost = async (req, res) => {
  await Post.create({ title: req.body.title, content: req.body.content });
  res.redirect("/");
};

// Formulaire d’édition
exports.getEditPostForm = async (req, res) => {
  const post = await Post.findById(req.params.id);
  res.render("edit-post", { post });
};

// Met à jour un post
exports.updatePost = async (req, res) => {
  await Post.findByIdAndUpdate(req.params.id, {
    title: req.body.title,
    content: req.body.content,
  });
  res.redirect(`/post/${req.params.id}`);
};

// Supprime un post
exports.deletePost = async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.redirect("/");
};
