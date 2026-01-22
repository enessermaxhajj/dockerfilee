const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('App po punon 🎉'));

app.listen(3000, '0.0.0.0', () => console.log('Server on 3000'));