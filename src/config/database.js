const mongoose = require("mongoose");

const connection = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);

    console.log("database is connected successfully");

  } catch (error) {
    
    console.log("database is not connect");
  }
};

connection();
