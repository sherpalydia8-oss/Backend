
import mongoose from "mongoose";

const { Schema } = mongoose;

const expenseSchema = new Schema({

  title: {
    type: String,
    required: true
  },

  amount: {
    type: Number,
    required: true,
    min: 0.01
  },

  category: {
    type: String,
    required: true
  },

  date: {
    type: String,
    required: true
  }

}, {
  timestamps: true
});

const Expense = mongoose.model("Expense", expenseSchema);

export default Expense;
