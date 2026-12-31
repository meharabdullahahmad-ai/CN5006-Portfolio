// Week 4 lab (tasks 1 to 7) plus the portfolio activity (city field and city query)
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/Week8';

const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  salary: Number,
  city: String // portfolio activity: new field
});

const Person = mongoose.model('modelname', PersonSchema, 'personCollection');

// Task 1
async function insertOne() {
  const doc1 = new Person({ name: 'NHQ', age: 32, gender: 'Male', salary: 1234 });
  const savedDoc = await doc1.save();
  console.log('One document inserted');
  console.log(savedDoc);
}

// Task 2
async function insertMany() {
  const result = await Person.insertMany([
    { name: 'SimonNHQ', age: 42, gender: 'Male', salary: 3456 },
    { name: 'NeeshaNN', age: 53, gender: 'Female', salary: 1000 },
    { name: 'MaryNHQ', age: 27, gender: 'Female', salary: 5402 },
    { name: 'MikeNJQ', age: 40, gender: 'Male', salary: 4519 }
  ]);
  console.log('Many documents inserted:', result.length);
}

// Task 3
async function findAll() {
  const docs = await Person.find({}).sort({ salary: 1 }).select('name salary age city').limit(100);
  console.log('Showing multiple documents');
  docs.forEach((doc) => console.log(doc.age, doc.name, doc.salary, doc.city ?? '-'));
}

// Task 4
async function findFemalesOver30() {
  const givenAge = 30;
  const docs = await Person.find({ gender: 'Female', age: { $gte: givenAge } })
    .sort({ salary: 1 })
    .select('name salary age')
    .limit(10);
  console.log(`Females aged ${givenAge} or above:`);
  docs.forEach((doc) => console.log(doc.age, doc.name, doc.salary));
}

// Task 5
async function countDocuments() {
  console.log('Total Documents Count:', await Person.countDocuments());
}

// Task 6
async function deleteManyPersons() {
  const result = await Person.deleteMany({ age: { $gte: 45 } });
  console.log('Deleted documents:', result);
}

// Task 7
async function updateManyPersons() {
  const result = await Person.updateMany({ gender: 'Female' }, { salary: 5555 });
  console.log('Update successful');
  console.log(result);
}

// Portfolio activity: insert records that have a city
async function insertPeopleWithCity() {
  const result = await Person.insertMany([
    { name: 'Aisha', age: 24, gender: 'Female', salary: 2800, city: 'London' },
    { name: 'Daniel', age: 31, gender: 'Male', salary: 3100, city: 'Birmingham' },
    { name: 'Priya', age: 29, gender: 'Female', salary: 3600, city: 'London' },
    { name: 'Tom', age: 38, gender: 'Male', salary: 2950, city: 'Manchester' }
  ]);
  console.log('Records with a city inserted:', result.length);
}

// Portfolio activity: only the people from one city
async function findByCity(city) {
  const docs = await Person.find({ city }).sort({ name: 1 });
  console.log(`People from ${city}: ${docs.length}`);
  docs.forEach((doc) => console.log(doc.name, doc.age, doc.gender, doc.salary, doc.city));
}

async function main() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');
    await insertOne();
    await insertMany();
    await findAll();
    await findFemalesOver30();
    await countDocuments();
    await deleteManyPersons();
    await updateManyPersons();
    await insertPeopleWithCity();
    await findByCity('London');
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await mongoose.connection.close();
    console.log('Connection closed');
  }
}

main();
