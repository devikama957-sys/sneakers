const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use(
  "/api/sneakers",
  require("./routes/sneakerRoutes")
);


// MongoDB Connection
mongoose.connect(process.env.MONGO_URL)

.then(() => {

  console.log(
    "Database connected successfully"
  );

  app.listen(process.env.PORT, () => {

    console.log(
      `Server running on port ${process.env.PORT}`
    );

  });

})

.catch((error) => {

  console.log(error);

});