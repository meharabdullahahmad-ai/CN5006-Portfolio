# CN5006 Portfolio Code

Code for the weekly labs and portfolio tasks. You need Node.js and MongoDB running locally on port 27017.

Run `npm install` once in any folder that has a `package.json`.

| Folder | Portfolio task | How to run |
|---|---|---|
| Week01_JavaScript_Basics | `arithmetic.js` | `node arithmetic.js` |
| Week02_MongoDB_Queries | `queries.js` | Import `people.csv` into `PeopleDB.people` in Compass, then `mongosh PeopleDB queries.js` |
| Week03_Node_Modules | `PortfolioTask.js` | `node index.js`, `node Exercise4.js`, `node PortfolioTask.js` |
| Week04_Mongoose | city field and query in `index.js` | `node index.js` |
| Week05_REST_API | five extra endpoints in `index.js` | `node index.js`, then http://localhost:5000 |
| Week07_React_Components | `DiscountCalculator.jsx` | `npm run dev`, then http://localhost:5173 |
| Week08_React_Hooks | `WeatherMoodWidget.jsx` | `npm run dev` |
| Week09_EMP_Management | `EmpCount.jsx` | `node Server.js` in `backend`, `npm run dev` in `frontend` |
| Week10_Online_Library | front end and back end | `node Server.js` in `backend`, `npm run dev` in `frontend` |
| Week11_Calculator | `Calculator.jsx` | `npm run dev` |

Only one server can use port 5000 at a time, so stop one week's server before starting another.

To use MongoDB Atlas instead of a local database, set the `MONGO_URI` environment variable. Do not commit a connection string that contains a password.

## Testing the Week 5 endpoints

`GET` routes open in a browser. Use Postman for the others:

| Method and URL | Body (raw, JSON) |
|---|---|
| `POST /insertMany` | the contents of `insertMany_body.json` |
| `GET /femalesOver30` | none |
| `GET /count` | none |
| `PUT /updateMany` | `{ "gender": "Female", "salary": 5555 }` |
| `DELETE /deleteMany/45` | none |

## Images

`Love.png`, `Like.png` and `Sad.png` in Week 8 are simple stand-ins. Replace them with the files from Moodle if you want the lab originals.
