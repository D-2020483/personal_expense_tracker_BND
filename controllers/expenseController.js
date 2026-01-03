import Expense from "../models/Expense.js";

// Add new expense
const addExpense = async (req, res) => {
  try {
    const { amount, category, description, date } = req.body;

    const newExpense = new Expense({
      amount,
      category,
      description,
      date,
    });

    const savedExpense = await newExpense.save();
    res.status(201).json(savedExpense);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add expense" });
  }
};

// Get all expenses
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.status(200).json(expenses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to get expenses" });
  }
};

// Get recent expenses
const getRecentExpenses = async (req, res) => {
  try {
    const recentExpenses = await Expense.find().sort({ date: -1 }).limit(6);
    res.status(200).json(recentExpenses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to get recent expenses" });
  }
};

export { addExpense, getExpenses, getRecentExpenses };
