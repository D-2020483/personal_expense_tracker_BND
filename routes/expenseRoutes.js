import express from "express";
import { addExpense, getExpenses, getRecentExpenses } from '../controllers/expenseController.js';


const router = express.Router();


// Expense routes
router.post('/add', addExpense);
router.get('/', getExpenses);
router.get('/recent', getRecentExpenses);

export default router;