const express= require('express');
const router = express.Router();
const expenseController = require('../controller/expenseController');

router.get("/",expenseController.getAllExpenses);
router.post("/addExpense",expenseController.addExpense);
router.put("/updateExpense/:id",expenseController.updateExpense);
router.delete("/deleteExpense/:id",expenseController.deleteExpense);

module.exports = router;