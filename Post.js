// Modèle Post — stockage en mémoire (tableau)
let posts = [
  {
    id: 1,
    title: 'Bienvenue sur mon blog tech !',
    content: `Bonjour ! Je suis Kenza, développeuse full stack et étudiante en master informatique à l'USTHB d'Alger.

Ce blog est l'endroit où je partage mes découvertes, mes projets et mes apprentissages dans le monde du développement web.

Au programme : React, Node.js, Express, bases de données, intelligence artificielle et bien plus encore. Reste connecté(e) !`,
    author: 'Bouhamam Kenza',
    category: 'Général',
    date: new Date('2025-01-15').toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }),
    readTime: '2 min',
  },
  {
    id: 2,
    title: 'Comprendre React Redux Toolkit en 5 minutes',
    content: `Redux Toolkit est la façon moderne et recommandée d'utiliser Redux avec React. Fini le boilerplate interminable !

Les concepts clés :
- **Store** : la source unique de vérité de ton application
- **Slice** : regroupe un reducer et ses actions en un seul endroit
- **useSelector** : lire des données depuis le store
- **useDispatch** : déclencher des actions pour modifier le state

Exemple simple avec un compteur :
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: state => { state.value += 1 },
    decrement: state => { state.value -= 1 },
  }
});

Plus besoin d'écrire des action creators à la main — Redux Toolkit les génère automatiquement !`,
    author: 'Bouhamam Kenza',
    category: 'React',
    date: new Date('2025-02-03').toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }),
    readTime: '5 min',
  },
  {
    id: 3,
    title: 'Node.js + Express : créer son premier serveur',
    content: `Node.js permet d'exécuter du JavaScript côté serveur. Associé à Express, on peut créer un serveur web en quelques lignes seulement.

Le minimum pour démarrer :
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello World !');
});

app.listen(3000, () => console.log('Serveur démarré !'));

Express nous offre un système de routing puissant, des middlewares pour traiter les requêtes, et la possibilité de servir des fichiers statiques. C'est la base de tout projet back-end en JavaScript !`,
    author: 'Bouhamam Kenza',
    category: 'Node.js',
    date: new Date('2025-02-20').toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }),
    readTime: '4 min',
  },
  {
    id: 4,
    title: 'Les algorithmes de clustering : K-means expliqué',
    content: `Le K-means est l'un des algorithmes de clustering les plus populaires en machine learning non supervisé.

Son fonctionnement en 4 étapes :
1. Choisir K centroïdes aléatoirement
2. Assigner chaque point au centroïde le plus proche
3. Recalculer la position des centroïdes
4. Répéter jusqu'à convergence

L'algorithme minimise la somme des distances entre chaque point et son centroïde. La difficulté principale est de choisir la bonne valeur de K — la méthode du coude (elbow method) peut nous y aider.

Applications : segmentation clients, compression d'images, détection d'anomalies...`,
    author: 'Bouhamam Kenza',
    category: 'IA',
    date: new Date('2025-03-10').toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }),
    readTime: '6 min',
  },
];

let nextId = posts.length + 1;

// Récupérer tous les articles
function getAllPosts() {
  return [...posts].reverse(); // plus récent en premier
}

// Récupérer un article par ID
function getPostById(id) {
  return posts.find(p => p.id === parseInt(id));
}

// Créer un nouvel article
function createPost({ title, content, author, category }) {
  const now = new Date();
  const post = {
    id: nextId++,
    title,
    content,
    author: author || 'Anonyme',
    category: category || 'Général',
    date: now.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }),
    readTime: Math.max(1, Math.ceil(content.split(' ').length / 200)) + ' min',
  };
  posts.push(post);
  return post;
}

module.exports = { getAllPosts, getPostById, createPost };
