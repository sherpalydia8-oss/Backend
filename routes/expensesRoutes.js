
import express from "express";

import {
    createExpenses,
    getAllExpenses,
    updatedExpenses,
    deleteExpenses
} from "../controllers/expensesControllers.js";

const router = express.Router();

router.post("/create", createExpenses);

router.get("/getAll", getAllExpenses);

router.put("/put/:id", updatedExpenses);

router.delete("/delete/:id", deleteExpenses);

export default router;
