const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

const ADMINS_FILE = path.join(__dirname, 'data', 'admins.json');
const PHARMACISTS_FILE = path.join(__dirname, 'data', 'pharmacists.json');
const CASHIERS_FILE = path.join(__dirname, 'data', 'cashiers.json');

// Get users from JSON files
const getUsers = () => {
    let users = [];

    try {
        if (fs.existsSync(ADMINS_FILE)) {
            const admins = JSON.parse(fs.readFileSync(ADMINS_FILE));
            users = users.concat(admins);
        }
        if (fs.existsSync(PHARMACISTS_FILE)) {
            const pharmacists = JSON.parse(fs.readFileSync(PHARMACISTS_FILE));
            users = users.concat(pharmacists);
        }
        if (fs.existsSync(CASHIERS_FILE)) {
            const cashiers = JSON.parse(fs.readFileSync(CASHIERS_FILE));
            users = users.concat(cashiers);
        }
    } catch (error) {
        console.error("Error reading user data files:", error);
        return [];
    }

    return users;
};

// Login Route
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    const users = getUsers();

    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        // In a real app, we would use JWT or sessions. 
        // For this mock, we just return the user info.
        res.json({
            success: true,
            user: {
                id: user.id,
                username: user.username,
                name: user.name,
                role: user.role,
                avatar: user.avatar
            }
        });
    } else {
        res.status(401).json({ success: false, message: 'Invalid username or password' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
