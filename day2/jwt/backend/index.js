const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');   // ← FIXED HERE
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb+srv://kavin:kavin2005@cluster0.owgbm7n.mongodb.net/');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
});
const User = mongoose.model('User', userSchema);

const foodschema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    daysSinceIAte: {
        type: Number,
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
});
const Food = mongoose.model('Food', foodschema);

// REGISTER
app.post('/api/register', async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword });
    await user.save();
    res.status(201).send('User registered');
});

// LOGIN
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) return res.status(400).send('Invalid credentials');

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) return res.status(400).send('Invalid credentials');

        const token = jwt.sign({ userId: user._id }, 'your_jwt_secret', { expiresIn: '1h' });
        res.json({ token });

    } catch (error) {
        res.status(500).send('Server error');
    }
});

// TOKEN MIDDLEWARE
const verifyToken = (req, res, next) => {
    let token = req.headers['authorization'];
    if (!token) return res.status(403).send('A token is required for authentication');

    token = token.replace('Bearer ', '');

    jwt.verify(token, 'your_jwt_secret', (err, decoded) => {
        if (err) return res.status(401).send('Invalid Token');

        req.userId = decoded.userId;
        next();
    });
};

// ADD FOOD
app.post('/api/foods', verifyToken, async (req, res) => {
    try {
        const { name, daysSinceIAte } = req.body;
        const food = new Food({ name, daysSinceIAte, user: req.userId });
        await food.save();
        res.status(201).json(food);
    } catch (error) {
        res.status(500).send('Server error');
    }
});

// UPDATE FOOD
app.put('/api/foods/:id', verifyToken, async (req, res) => {
    try {
        const { name, daysSinceIAte } = req.body;
        const food = await Food.findOneAndUpdate(
            { _id: req.params.id, user: req.userId },
            { name, daysSinceIAte },
            { new: true }
        );

        if (!food) return res.status(404).send('Food item not found');

        res.json(food);
    } catch (error) {
        res.status(500).send('Server error');
    }
});

// DELETE FOOD
app.delete('/api/foods/:id', verifyToken, async (req, res) => {
    try {
        const food = await Food.findOneAndDelete({ _id: req.params.id, user: req.userId });
        if (!food) return res.status(404).send('Food item not found');

        res.send('Food item deleted');
    } catch (error) {
        res.status(500).send('Server error');
    }
});

// GET FOODS
app.get('/api/foods', verifyToken, async (req, res) => {
    try {
        const foods = await Food.find({ user: req.userId });
        res.json(foods);
    } catch (error) {
        res.status(500).send('Server error');
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
