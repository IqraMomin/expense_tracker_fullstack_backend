const Expenses = require("../models/expenses");


const getAllExpenses = async(req,res)=>{
    try{
        const expenses = await Expenses.findAll();
        if(!expenses){
            res.status(404).send("No Expense found");
            return;
        }
        res.status(200).json(expenses);
    }
    catch(err){
        res.json({Error:err.message});
    }
}

const addExpense = async(req,res)=>{
    try{
        const expense = await Expenses.create(req.body);
        if(!expense){
            res.status(404).send("Failed to add the expense");
            return;
        }
        res.status(201).json(expense);
    }
    catch(err){
        res.json({Error:err.message});
    }
}
const deleteExpense = async(req,res)=>{
    try{
        const expense = await Expenses.destroy({
            where:{
                id:req.params.id
            }
        })
        if(!expense){
            res.status(404).send("Failed to delete the expense");
            return;
        }
        res.status(200).json(expense);
    }
    catch(err){
        res.json({Error:err.message});
    }
}

const updateExpense = async(req,res)=>{
    try{

    }
    catch(err){
        res.json({Error:err.message});
    }
}

module.exports = {
    getAllExpenses,addExpense,deleteExpense,updateExpense
}