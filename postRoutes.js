const express    = require('express');
const router     = express.Router();
const controller = require('../controllers/postController');

// ── Vues HTML (EJS) ──
router.get('/',           controller.getAllPosts);      // Liste des articles
router.get('/new',        controller.getNewPostForm);   // Formulaire création
router.get('/posts/:id',  controller.getPostById);      // Détail d'un article
router.post('/posts',     controller.createPost);       // Créer un article

// ── API JSON ──
router.get('/api/posts',      controller.getAllPostsJSON);   // GET tous → JSON
router.get('/api/posts/:id',  controller.getPostByIdJSON);   // GET un → JSON

module.exports = router;
