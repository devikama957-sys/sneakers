const express = require("express");

const router = express.Router();

const Sneaker =
  require("../models/Sneaker");


// CREATE Sneaker
router.post("/", async (req, res) => {

  try {

    const sneaker =
      await Sneaker.create(req.body);

    res.status(201).json(sneaker);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// READ Sneakers
router.get("/", async (req, res) => {

  try {

    const sneakers =
      await Sneaker.find();

    res.json(sneakers);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// UPDATE Sneaker
router.put("/:id", async (req, res) => {

  try {

    const updatedSneaker =
      await Sneaker.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(updatedSneaker);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// DELETE Sneaker
router.delete("/:id", async (req, res) => {

  try {

    await Sneaker.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
      "Sneaker deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;