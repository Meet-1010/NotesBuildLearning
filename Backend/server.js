// Server ko start karna
// Databse se connect karna

require('dotenv').config()
const connectToDB = require("./src/config/database");
const app = require("./src/app");

connectToDB()

app.listen(8000, ()=>{
    console.log("Server is running on 8000");
})