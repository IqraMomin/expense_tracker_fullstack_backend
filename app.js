const express = require('express');
const db = require('./utils/db-connection');
const app = express();
require('./models/expenses');
const port = 3000;

app.use(express.json());

const cors = require('cors');

const expenseRoutes = require('./routes/expenseRoutes');

app.use(cors());

app.use("/expenses",expenseRoutes);

db.sync({force:false}).then(()=>{
    app.listen(port,()=>{
        console.log(`Server is Up and Running on port ${port}`);
    });
})
.catch(err=>{
    console.log(err)
})
