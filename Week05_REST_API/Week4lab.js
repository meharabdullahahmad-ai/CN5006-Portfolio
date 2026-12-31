// CRUD functions from the Week 4 lab, exported so the Express routes can call them.
// Every function returns its result so the route can send it to the client.
const mongoose = require('mongoose');

const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  salary: Number
});

const Person = mongoose.model('modelname', PersonSchema, 'personCollection');

async function insertOne(name, age, gender, salary) {
  return new Person({ name, age, gender, salary }).save();
}

async function insertMany(people) {
  return Person.insertMany(people);
}

async function findAll() {
  return Person.find({}).sort({ salary: 1 }).select('name salary age gender').limit(100);
}

async function findFemalesOver30() {
  return Person.find({ gender: 'Female', age: { $gte: 30 } })
    .sort({ salary: 1 })
    .select('name salary age gender');
}

async function countDocuments() {
  return Person.countDocuments();
}

async function deleteManyPersons(minAge) {
  return Person.deleteMany({ age: { $gte: minAge } });
}

async function updateManyPersons(gender, salary) {
  return Person.updateMany({ gender }, { salary });
}

module.exports = {
  insertOne, insertMany, findAll, findFemalesOver30,
  countDocuments, deleteManyPersons, updateManyPersons
};
