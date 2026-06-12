const Post = require('../models/Post');

// GET / — Liste tous les articles (vue EJS)
function getAllPosts(req, res) {
  const posts = Post.getAllPosts();
  res.render('index', { title: 'Blog — Bouhamam Kenza', posts });
}

// GET /posts/:id — Affiche un article (vue EJS)
function getPostById(req, res) {
  const post = Post.getPostById(req.params.id);
  if (!post) {
    return res.status(404).render('404', { title: 'Article introuvable' });
  }
  res.render('post', { title: post.title, post });
}

// GET /new — Formulaire de création
function getNewPostForm(req, res) {
  res.render('new', { title: 'Nouvel article' });
}

// POST /posts — Créer un article (retourne JSON)
function createPost(req, res) {
  const { title, content, author, category } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: 'Le titre et le contenu sont obligatoires.' });
  }

  const post = Post.createPost({ title, content, author, category });
  res.redirect('/');
}

// GET /api/posts — Retourne tous les articles en JSON
function getAllPostsJSON(req, res) {
  const posts = Post.getAllPosts();
  res.json(posts);
}

// GET /api/posts/:id — Retourne un article en JSON
function getPostByIdJSON(req, res) {
  const post = Post.getPostById(req.params.id);
  if (!post) return res.status(404).json({ error: 'Article introuvable.' });
  res.json(post);
}

module.exports = {
  getAllPosts,
  getPostById,
  getNewPostForm,
  createPost,
  getAllPostsJSON,
  getPostByIdJSON,
};
