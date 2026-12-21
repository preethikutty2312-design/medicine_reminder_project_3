const express = require("express");
const Medicine = require("../models/Medicine");
const router = express.Router();

// GET all medicines
router.get("/", async (req, res) => {
  try {
    const medicines = await Medicine.find().sort({ createdAt: -1 });
    res.json(medicines);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch medicines." });
  }
});

// GET one medicine
router.get("/:id", async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (!medicine) return res.status(404).json({ message: "Medicine not found." });
    res.json(medicine);
  } catch (error) {
    res.status(400).json({ message: "Invalid medicine ID." });
  }
});

// ADD medicine
router.post("/", async (req, res) => {
  try {
    const { name, category, quantity, price, expiryDate } = req.body;
    if (!name || quantity === undefined || price === undefined) {
      return res.status(400).json({ message: "Name, quantity and price are required." });
    }
    const medicine = await Medicine.create({
      name, category, quantity, price, expiryDate: expiryDate || null
    });
    res.status(201).json(medicine);
  } catch (error) {
    res.status(400).json({ message: error.message || "Unable to add medicine." });
  }
});

// UPDATE medicine
router.put("/:id", async (req, res) => {
  try {
    const medicine = await Medicine.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    });
    if (!medicine) return res.status(404).json({ message: "Medicine not found." });
    res.json(medicine);
  } catch (error) {
    res.status(400).json({ message: error.message || "Unable to update medicine." });
  }
});

// DELETE medicine
router.delete("/:id", async (req, res) => {
  try {
    const medicine = await Medicine.findByIdAndDelete(req.params.id);
    if (!medicine) return res.status(404).json({ message: "Medicine not found." });
    res.json({ message: "Medicine deleted successfully." });
  } catch (error) {
    res.status(400).json({ message: "Unable to delete medicine." });
  }
});

module.exports = router;
