import Expense from "../model/Expenses.js"; 


export const createExpenses = async (req, res) => {
    try {
        const newExpense = await Expense.create(req.body);

        res.status(201).json({
            message: "Expense created successfully",
            data: newExpense
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

export const getAllExpenses = async (req, res) => {
    const expenses = await Expense.find();
    res.json({
        message: "Expenses retrieved successfully",
        data: expenses
    });
};

export const updatedExpenses = async (req, res) => {
    const updatedExpenses = await Expense.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json({
        message: "Expenses updated successfully",
        data: updatedExpenses
    });
};

export const deleteExpenses = async (req, res) => {
  try {
    const deletedExpense = await Expense.findByIdAndDelete(
      req.params.id
    );

    if (!deletedExpense) {
      return res.status(404).json({
        message: "Expense not found"
      });
    }

    res.json({
      message: "Expense deleted successfully",
      data: deletedExpense
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};


