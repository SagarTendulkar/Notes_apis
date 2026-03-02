// Create a server
// import the express
const express = require("express")
const dotenv = require("dotenv")
const connectDB = require("./db/db")

// Load environment variables
dotenv.config();

// creating server instance
const app = express()

// Connect to DB
connectDB()

// To read JSON data
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Welcome to my notes app!');
});


// import routes
const noteRoutes = require("./routes/notesRoutes")

app.use("/api/notes", noteRoutes)

// Exporting 
module.exports = app;