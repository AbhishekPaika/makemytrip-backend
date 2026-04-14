import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import contentRouter from "./routes/contentRoutes.js";
import inquiryRouter from "./routes/inquiryRoutes.js";

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api", contentRouter);
app.use("/api", inquiryRouter);

app.use((err, req, res, next) => {
  console.error(err.stack);

  const statusCode = res.statusCode !== 200 ? res.statusCode : err.statusCode || 500;
  res.status(statusCode).json({ message: err.message });
});

app.listen(process.env.PORT, () => console.log("Server running on port " + process.env.PORT));
