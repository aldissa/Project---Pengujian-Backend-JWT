const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

const secretKey = 'rahasiasecure';

app.post('/login', (req, res) => {
    const { username } = req.body;

    const token = jwt.sign(
        { username },
        secretKey,
        { expiresIn: '1h' }
    );

    res.json({ token });
});

const verifyToken = (req, res, next) => {
    const token = req.header('Authorization');

    if (!token) {
        return res
        .status(401)
        .json({ message: 'Akses ditolak karena token tidak disertakan.' });
    }

    try {
        const decoded = jwt.verify(token, secretKey);
        req.user = decoded;
        next();
    } catch (error) {
        return res
        .status(401)
        .json({ message: 'Token tidak valid.' });
    }
};

app.get('/secure-endpoint', verifyToken, (req, res) => {
    res.json({
        message: 'Akses ke protected route berhasil.',
        user: req.user
    });
});

app.listen(3000, () => {
    console.log('Server berjalan di port 3000');
});

module.exports = app;