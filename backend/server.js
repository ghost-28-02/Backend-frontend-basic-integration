const express = require("express");
const app = express();

const cors = require("cors");

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));


app.use(express.json());
require("dotenv").config();

const PORT = process.env.PORT || 5000;

const userRoutes = require("./routes/user")

app.use("/api/v1",userRoutes);


app.listen(PORT, ()=>{
    console.log(`server started at Port no. ${PORT}`);
})

const dbConnect = require("./config/database");
dbConnect();


