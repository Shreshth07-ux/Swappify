const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors()); // Allows your frontend to talk to your backend
app.use(express.json()); // Allows your server to read JSON bodies

// --- ROUTES WILL GO HERE ---
app.get('/api/health', (req, res) => {
    res.status(200).json({ message: "Skill Swap API is live!" });
});
// --- AUTHENTICATION ROUTES ---

app.post('/api/auth/register', async (req, res) => {
    try {
        // 1. Grab the data the frontend sent you in the request body
        const { name, email, password, skillsOffered, skillsWanted } = req.body;

        // 2. Business Logic: Validate the data
        if (!name || !email || !password) {
            return res.status(400).json({ error: "Name, email, and password are required!" });
        }

        // 3. Hand off to the Database! 
        // (Since your teammate handles the DB, you just call their function here. 
        // For now, we will simulate it with a console.log)
        console.log("Hey DB Teammate, please save this user:", req.body);

        // 4. Send the success response back to the frontend
        res.status(201).json({ 
            message: "User registered successfully!", 
            user: { name, email, skillsOffered, skillsWanted } 
        });

    } catch (error) {
        console.error("Registration Error:", error);
        res.status(500).json({ error: "Internal server error during registration." });
    }
});

// --- SOCKET.IO SETUP ---
const io = new Server(server, {
    cors: { origin: "*" } // Update this to your frontend URL later
});

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);
    // Chat logic will go here
    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

// Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
app.post('/api/auth/login', async (req, res) => {
    try {
        // 1. Grab the login credentials
        const { email, password } = req.body;

        // 2. Validate input
        if (!email || !password) {
            return res.status(400).json({ error: "Email and password are required!" });
        }

        // 3. Hand off to the Database Teammate!
        // They need to check if the user exists and if the password matches.
        console.log(`Hey DB Teammate, verify user: ${email}`);

        // 4. Generate a JWT Token (We will use a fake one for testing right now)
        const mockJwtToken = "header.payload.signature_hackathon_magic";

        // 5. Send success response back to the frontend
        res.status(200).json({ 
            message: "Login successful!", 
            token: mockJwtToken 
        });

    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ error: "Internal server error during login." });
    }
});
// --- MATCHING ROUTES ---

app.get('/api/matches/suggestions', async (req, res) => {
    try {
        // 1. Identify the user asking for their feed 
        // (In the final version, this comes from the JWT middleware)
        const currentUserId = req.headers['user-id']; 

        if (!currentUserId) {
            return res.status(401).json({ error: "Unauthorized. Please log in first." });
        }

        // 2. Hand off to the DB Teammate! 
        // Tell them to execute the rules from your blueprint:
        console.log(`Hey DB Teammate, run the matching engine for user: ${currentUserId}`);
        console.log(`Need users where:`);
        console.log(`- Their skillsOffered intersects with current user's skillsWanted`);
        console.log(`- Their skillsWanted intersects with current user's skillsOffered`);
        console.log(`- Calculate the Match Score and sort them!`);

        // 3. Mocking the DB teammate's response for testing
        const mockMatchFeed = [
            {
                _id: "user_890",
                name: "Sam",
                skillsOffered: ["UI/UX Design"],
                skillsWanted: ["React"],
                matchScore: 2
            },
            {
                _id: "user_456",
                name: "Jordan",
                skillsOffered: ["Python", "Data Analysis"],
                skillsWanted: ["JavaScript"],
                matchScore: 1
            }
        ];

        // 4. Send the sorted feed back to the frontend [cite: 59]
        res.status(200).json({
            message: "Match suggestions fetched successfully!",
            feed: mockMatchFeed
        });

    } catch (error) {
        console.error("Match Fetching Error:", error);
        res.status(500).json({ error: "Internal server error while fetching matches." });
    }
});