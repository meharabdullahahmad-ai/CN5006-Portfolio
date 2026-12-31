const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/Employee';

app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log(err.message));

const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  salary: Number
});

const Person = mongoose.model('modelname', PersonSchema, 'personCollection');

// Insert one
app.post('/api/persons', async (req, res) => {
  try {
    const { name, age, gender, salary } = req.body;
    res.status(201).json(await new Person({ name, age, gender, salary }).save());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Find all
app.get('/api/persons', async (req, res) => {
  try {
    res.json(await Person.find({}).sort({ salary: 1 }).select('name age salary gender'));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Count documents (used by EmpCount.jsx)
app.get('/api/persons/count', async (req, res) => {
  try {
    res.json({ totalDocuments: await Person.countDocuments() });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update the salary of everyone of one gender
app.put('/api/persons/update-salary', async (req, res) => {
  try {
    const { gender, salary } = req.body;
    res.json(await Person.updateMany({ gender }, { salary }));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
