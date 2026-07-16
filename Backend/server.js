import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


// OpenAI Setup
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});


// Temporary Expenses Data
let expenses = [
  {
    id: 1,
    title: "Food",
    amount: 350,
    category: "Food"
  },
  {
    id: 2,
    title: "Travel",
    amount: 600,
    category: "Travel"
  }
];


// Test Backend
app.get("/", (req, res) => {
  res.send("Expense Tracker Backend Running 🚀");
});


// Get Expenses
app.get("/api/expenses", (req, res) => {
  res.json(expenses);
});


// Add Expense
app.post("/api/expenses", (req, res) => {

  const newExpense = {
    id: Date.now(),
    title: req.body.title,
    amount: req.body.amount,
    category: req.body.category
  };

  expenses.push(newExpense);

  res.json({
    message: "Expense Added Successfully ✅",
    expense: newExpense
  });

});


// Delete Expense
app.delete("/api/expenses/:id", (req, res) => {

  expenses = expenses.filter(
    expense => expense.id != req.params.id
  );

  res.json({
    message: "Expense Deleted Successfully ✅"
  });

});


// AI Suggestion
app.post("/api/ai-suggestion", async (req, res) => {

  try {

    const userExpenses = req.body.expenses;

    const response = await client.chat.completions.create({

      model: "gpt-4.1-mini",

      messages: [
        {
          role: "user",
          content: `
          You are a financial assistant.
          Analyze these expenses and give simple saving suggestions:

          ${JSON.stringify(userExpenses)}
          `
        }
      ]

    });


    res.json({
      suggestion: response.choices[0].message.content
    });


  } catch(error) {

    res.status(500).json({
      error: error.message
    });

  }

});


// Server Start
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});