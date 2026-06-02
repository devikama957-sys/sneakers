const mongoose = require("mongoose");

const sneakerSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  brand: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  image: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  size: {
    type: Number,
    required: true
  }

});

module.exports =
  mongoose.model("Sneaker", sneakerSchema);