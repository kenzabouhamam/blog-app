const express = require('express');
const path    = require('path');
const postRoutes = require('./routes/postRoutes');

const app  = express();
const PORT = 3000;

// ── Moteur de templates EJS ──
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ── Middlewares ──
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ── Routes ──
app.use('/', postRoutes);

// ── 404 ──
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page introuvable' });
});

// ── Démarrage ──
app.listen(PORT, () => {
  console.log(`✅ Blog démarré sur http://localhost:${PORT}`);
});
