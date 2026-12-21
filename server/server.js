require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const loginRoutes = require("./routes/loginRoutes");
const sessionRoutes = require("./routes/sessionRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.log("Error connecting to MongoDB:", error.message);
    process.exit(1);
  }
};

connectDB();

app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));
app.use("/api/users", loginRoutes);
app.use("/api/sessions", sessionRoutes);

app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});