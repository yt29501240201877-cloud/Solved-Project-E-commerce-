require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(express.json());

// Bug: db function promise
// fix: db function async & await
const PORT = process.env.PORT || 3000;

async function dbconnest() {
    try {
        await  mongoose.connect(process.env.URL)
        console.log("Connected Successfully");
    } catch (error) {
        console.log(error);
    }
}

dbconnest();

app.use("/", productRoutes);

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
