const express = require('express');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const {
  insertOne, insertMany, findAll, findFemalesOver30,
  countDocuments, deleteManyPersons, updateManyPersons
} = require('./Week4lab');

const app = express();
const PORT = 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/Employee';
const STUDENTS_FILE = path.join(__dirname, 'Students.json');

app.use(express.urlencoded({ extended: true })); // HTML form data
app.use(express.json()); // JSON data

mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.log(err.message));

// ---------- Exercises 1 and 2: basic routes and URL parameters ----------
app.get('/', (req, res) => res.send('Hello! This is my first Express application.'));
app.get('/about', (req, res) => res.send('This is a basic Express application'));
app.get('/users/:userId/books/:bookId', (req, res) => res.send(req.params));

// ---------- Exercise 3: reading and searching a JSON file ----------
app.get('/GetStudents', (req, res) => {
  fs.readFile(STUDENTS_FILE, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ status: false, statusCode: 500, message: 'Error reading Students.json' });
    }
    res.status(200).json({
      status: true,
      statusCode: 200,
      requestedAt: new Date().toISOString(),
      requestUrl: req.originalUrl,
      requestMethod: req.method,
      studentData: JSON.parse(data)
    });
  });
});

app.get('/GetStudent/:id', (req, res) => {
  fs.readFile(STUDENTS_FILE, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ status: false, statusCode: 500, message: 'Error reading Students.json' });
    }
    const student = JSON.parse(data)['Student' + req.params.id];
    if (student) return res.status(200).json(student);
    res.status(404).json({
      status: false,
      statusCode: 404,
      message: 'Student Not Found',
      requestedAt: new Date().toISOString(),
      requestUrl: req.originalUrl,
      requestMethod: req.method
    });
  });
});

// ---------- POST from an HTML form ----------
app.get('/studentinfo', (req, res) => res.sendFile('StudentInfo.html', { root: __dirname }));

app.post('/submit-data', (req, res) => {
  res.send({
    status: true,
    message: 'Form Details',
    data: {
      name: req.body.firstName + ' ' + req.body.lastName,
      age: req.body.myAge,
      gender: 'Gender: ' + req.body.gender,
      qualification: 'Qualification: ' + req.body.Qual
    }
  });
});

// ---------- MongoDB routes from the lab ----------
// Runs a database function and turns any error into a 500 response
const handle = (action) => async (req, res) => {
  try {
    await action(req, res);
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};

app.get('/Showform', (req, res) => res.sendFile('Personform.html', { root: __dirname }));

app.post('/insertOne', handle(async (req, res) => {
  const { name, age, gender, salary } = req.body;
  const data = await insertOne(name, age, gender, salary);
  res.status(201).json({ status: true, message: 'Person inserted successfully', data });
}));

app.get('/persons', handle(async (req, res) => res.json(await findAll())));

// ---------- Portfolio activity: the additional endpoints ----------
// POST /insertMany   body: an array of people
app.post('/insertMany', handle(async (req, res) => {
  if (!Array.isArray(req.body) || req.body.length === 0) {
    return res.status(400).json({ status: false, message: 'Send a JSON array of people' });
  }
  const data = await insertMany(req.body);
  res.status(201).json({ status: true, message: `${data.length} people inserted`, data });
}));

// GET /femalesOver30
app.get('/femalesOver30', handle(async (req, res) => {
  const data = await findFemalesOver30();
  res.json({ status: true, total: data.length, data });
}));

// GET /count
app.get('/count', handle(async (req, res) => {
  res.json({ status: true, totalDocuments: await countDocuments() });
}));

// PUT /updateMany   body: { "gender": "Female", "salary": 5555 }
app.put('/updateMany', handle(async (req, res) => {
  const { gender, salary } = req.body;
  if (!gender || salary === undefined) {
    return res.status(400).json({ status: false, message: 'gender and salary are required' });
  }
  const result = await updateManyPersons(gender, salary);
  res.json({ status: true, matched: result.matchedCount, updated: result.modifiedCount });
}));

// DELETE /deleteMany/45   deletes everyone aged 45 or above
app.delete('/deleteMany/:minAge', handle(async (req, res) => {
  const minAge = Number(req.params.minAge);
  if (Number.isNaN(minAge)) {
    return res.status(400).json({ status: false, message: 'minAge must be a number' });
  }
  const result = await deleteManyPersons(minAge);
  res.json({ status: true, deleted: result.deletedCount });
}));

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
