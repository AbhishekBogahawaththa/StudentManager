const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "studentdb",
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("DB Error:", err));

const studentRoutes = require("./routes/studentRoutes");
app.use("/api/students", studentRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
