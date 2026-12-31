// Week 2 lab tasks. Run in the MongoDB shell (mongosh) after importing people.csv
// into database PeopleDB, collection people:
//     mongosh PeopleDB queries.js
// Each pipeline can also be pasted into the Aggregations tab in Compass.

// Task 1: people with a Master education, grouped by marital status
print('Task 1: Master education by marital status');
printjson(db.people.aggregate([
  { $match: { education: 'Master' } },
  { $group: {
      _id: '$maritalstatus',
      AvgAge: { $avg: '$age' }, MinAge: { $min: '$age' }, MaxAge: { $max: '$age' },
      AvgSalary: { $avg: '$salary' }, MinSalary: { $min: '$salary' }, MaxSalary: { $max: '$salary' }
  } },
  { $sort: { _id: 1 } }
]).toArray());

// Task 2: salary figures for each age, females
print('Task 2: female salary by age');
printjson(db.people.aggregate([
  { $match: { gender: 'Female' } },
  { $group: {
      _id: '$age',
      MinSalary: { $min: '$salary' }, MaxSalary: { $max: '$salary' }, AvgSalary: { $avg: '$salary' }
  } },
  { $sort: { _id: 1 } }
]).toArray());

// Task 3: salary figures for each age, males
print('Task 3: male salary by age');
printjson(db.people.aggregate([
  { $match: { gender: 'Male' } },
  { $group: {
      _id: '$age',
      MinSalary: { $min: '$salary' }, MaxSalary: { $max: '$salary' }, AvgSalary: { $avg: '$salary' }
  } },
  { $sort: { _id: 1 } }
]).toArray());

// Task 4: count married and single females and males
print('Task 4: count by gender and marital status');
printjson(db.people.aggregate([
  { $group: { _id: { gender: '$gender', maritalstatus: '$maritalstatus' }, Total: { $sum: 1 } } },
  { $sort: { '_id.gender': 1, '_id.maritalstatus': 1 } }
]).toArray());
