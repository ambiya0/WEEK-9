
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Local MongoDB connection
const MONGO_URI = "mongodb://127.0.0.1:27017/Employee";

// Middleware
app.use(cors());
app.use(express.json());

// Schema
const PersonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    gender: String,
    salary: Number
});

// Model
const Person = mongoose.model(
    "modelname",
    PersonSchema,
    "personCollection"
);

// HEALTH CHECK
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Backend is running successfully!"
    });
});

// INSERT ONE PERSON
app.post("/api/persons", async (req, res) => {
    try {
        const person = new Person({
            name: req.body.name,
            age: req.body.age,
            gender: req.body.gender,
            salary: req.body.salary
        });

        const savedPerson = await person.save();

        res.status(201).json(savedPerson);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// FIND ALL PERSONS
app.get("/api/persons", async (req, res) => {
    try {
        const persons = await Person.find({})
            .sort({ salary: 1 })
            .select("name age salary gender");

        res.status(200).json(persons);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// COUNT DOCUMENTS
app.get("/api/persons/count", async (req, res) => {
    try {
        const count = await Person.countDocuments();

        res.status(200).json({
            totalDocuments: count
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// UPDATE SALARY BY GENDER
app.put("/api/persons/update-salary", async (req, res) => {
    try {
        const result = await Person.updateMany(
            {
                gender: req.body.gender
            },
            {
                $set: {
                    salary: req.body.salary
                }
            }
        );

        res.status(200).json(result);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// START SERVER
async function startServer() {
    try {
        await mongoose.connect(MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
}

startServer();