const {DataTypes} =require('sequelize');
const sequelize = require('../utils/db-connection');

const Expenses = sequelize.define('Expenses',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    amount:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    description:{
        type:DataTypes.STRING
    },
    type:{
        type:DataTypes.STRING
    },
    date:{
        type:DataTypes.DATE
    }
})

module.exports = Expenses;