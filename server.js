require("dotenv").config();
const app = require("./src/app");
const connectToDB = require("./src/config/database");

connectToDB();
const port = process.env.PORT;
app.listen(port, () => {
  console.log(`server is running on port ${3000}` || 4000);
});
