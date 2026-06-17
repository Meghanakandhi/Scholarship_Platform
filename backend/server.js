require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes =
require("./routes/authRoutes");

const scholarshipRoutes =
require("./routes/scholarshipRoutes");

const applicationRoutes =
require("./routes/applicationRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
"mongodb://127.0.0.1:27017/scholarshipDB"
)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

app.use("/api/auth", authRoutes);

app.use(
"/api/scholarships",
scholarshipRoutes
);

app.use(
"/api/application",
applicationRoutes
);

app.listen(5000, () => {
  console.log("Server Running");
});