import express from "express";
import Expense from "../models/Expense.js";

const router = express.Router();


// Add Expense
router.post("/add", async (req, res) => {
  try {
    const expense = new Expense(req.body);

    const savedExpense = await expense.save();

    res.status(201).json(savedExpense);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// Get All Expenses
router.get("/", async (req, res) => {
  try {

    const expenses = await Expense.find();

    res.json(expenses);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});


export default router;