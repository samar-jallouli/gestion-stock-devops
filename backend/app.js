const express = require('express');
const cors = require('cors');
const path = require('path');

const userRoutes = require('./routes/userRoutes');
const ArticlesRoutes = require('./routes/ArticleRoutes');
const CatRoutes = require('./routes/CatRoutes');
const CommandeRoutes = require('./routes/CommandeRoutes');
const FournisseurRoutes = require('./routes/FournisseurRoutes');
const RapportRoutes = require('./routes/RapportsRoutes');

const app = express();

app.use(express.json());
app.use(cors());
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/categories', CatRoutes);
app.use('/', userRoutes);
app.use('/articles', ArticlesRoutes);
app.use('/commandes', CommandeRoutes);
app.use('/fournisseur', FournisseurRoutes);
app.use('/rapport', RapportRoutes);
app.use('/public', express.static(path.join(__dirname, 'public')));

module.exports = app;
