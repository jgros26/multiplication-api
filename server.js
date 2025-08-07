const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Permet les requêtes depuis d'autres domaines
app.use(express.json()); // Parse le JSON

// Route pour la multiplication
app.post('/multiply', (req, res) => {
    const { a, b } = req.body;
    
    // Validation
    if (typeof a !== 'number' || typeof b !== 'number') {
        return res.status(400).json({ error: 'a et b doivent être des nombres' });
    }
    
    const result = a * b;
    res.json({ result: result });
});

// Route de test
app.get('/', (req, res) => {
    res.json({ message: 'API de multiplication fonctionnelle!' });
});

app.listen(PORT, () => {
    console.log(`API démarrée sur le port ${PORT}`);
});