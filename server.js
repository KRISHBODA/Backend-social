require("dotenv").config();
const express = require('express');
const userRoutes = require('./src/routes/user.routes');

const app = express();

//Middleware
app.use(express.json());

//Routes
app.use("/users", userRoutes);

// home server
app.get('/', (req,res) => {
    res.send('server is running');
});


//start server
app.listen(process.env.PORT, () => {
    console.log('server running on port ${process.env.PORT}');
});