const express = require('express');
const fs = require('fs');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Read Database
const readDB = () => JSON.parse(fs.readFileSync('./db.json'));

// Get Candidates
app.get('/api/candidates', (req, res) => {
    res.json(readDB());
});

// Cast Vote
app.post('/api/vote', (req, res) => {
    const { posId, candId } = req.body;
    let data = readDB();
    data.positions[posId].candidates[candId].votes++;
    fs.writeFileSync('./db.json', JSON.stringify(data));
    res.json({ success: true });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));