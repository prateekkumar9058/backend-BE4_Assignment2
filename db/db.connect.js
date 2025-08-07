const mongoose = require("mongoose");
require("dotenv").config();

const mongoUri = process.env.MONGODB;

async function initializeDatabase(params) {
  await mongoose
    .connect(mongoUri)
    .then(() => {
      console.log("Database connected successfully");
    })
    .catch((error) => console.log("Error in connecting database.", error));
}

module.exports = { initializeDatabase };
