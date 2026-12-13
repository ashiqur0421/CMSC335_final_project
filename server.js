"use strict";

require("dotenv").config();
const mongoose = require("mongoose");

const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

// serving static files from the current directory
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/style.css", (req, res) => {
    res.sendFile(path.join(__dirname, "style.css"));
});

app.get("/particleInfo_fetch_api.js", (req, res) => {
    res.sendFile(path.join(__dirname, "particleInfo_fetch_api.js"));
});

app.get("/stand_model_particle_physics.jpg", (req, res) => {
    res.sendFile(path.join(__dirname, "stand_model_particle_physics.jpg"));
});

app.get("/fav_particle_handling.js", (req, res) => {
    res.sendFile(path.join(__dirname, "fav_particle_handling.js"));
});

const bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({ extended: false }));

/****
schema for Mongoose dataentry
****/
const schema = new mongoose.Schema({
    particle: { type: String, required: true }
});

const Favorite = mongoose.model("Favorite", schema);

/**** 
Creating the router for handling the /favorites. 
More specifically, the router handles the POST request to save a particle and 
the GET request to retrieve all saved particles from MongoDB 
****/
const router = express.Router();
router.post("/", async (req, res) => {
    try {
        const particle = req.body.particle;

        if (typeof particle !== "string" || !particle.trim()) {
            return res.status(400).send("Choose a particle.");
        }
        await Favorite.create({ particle });
        res.redirect("/#favorites"); // redirecting to the favorites section of the page after saving the particle
    } catch (error) {
        res.status(500).send("Could not save particle."); // sending a 500 error if there was an issue saving the particle
    }
});
// retrieving all saved particles
router.get("/", async (req, res) => {
    try {
        const favorites = await Favorite.find();
        res.json(favorites);
    } catch (error) {
        res.status(500).send("Could not get back particles.");
    }
});

app.use("/favorites", router); // using the router for handling requests to /favorites

/****
Connecting to the MongoDB database using Mongoose and starting the server
****/
mongoose.connect(process.env.MONGO_CONNECTION_STRING)
    .then(() => {
        app.listen(port, () => {
            console.log(`Server running at http://localhost:${port}`);
        });
    })
    .catch(error => console.error(error.message));