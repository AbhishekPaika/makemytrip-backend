import express from "express";
import Inquiry from "../models/Inquiry.js";
const router = express.Router();

router.post("/inquiry", async (req, res, next) => {
  try {
    const form = await Inquiry.create(req.body);

    res.status(201).json(form);
  } catch (error) {
    next(error);
  }
});

export default router;
