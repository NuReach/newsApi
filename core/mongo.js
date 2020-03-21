const mongoose = require("mongoose");
const chalk = require("chalk");

const db = () => {
  try {
    console.log(`Connecting to MongoDB ${process.env.MONGO_DB_URI} ...`);
    const db = mongoose.connect(process.env.MONGO_DB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    mongoose.connection.once("open", function () {
      console.log(chalk.yellow.bold("Mongo DB connected."));
    });

    return db;
  } catch (error) {
    console.log("===> Connect to MongoDB error: ", error);
  }
};

module.exports = db;