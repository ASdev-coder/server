const Expense = require("../models/Expense");

const all = async (req, res) => {
  const expenses = await Expense.find({});
  res.status(200).json({
    data: expenses,
  });
};

const getById = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    res.status(200).json({
      data: expense,
    });
  } catch (error) {
    return res.status(404).json({
      error: {
        message: "expense not Found",
      },
    });
  }
};

const create = async (req, res) => {
  try {
    const expense = new Expense(req.body);
    const savedExpense = await expense.save();

    res.status(201).json({
      data: savedExpense,
    });
  } catch (error) {
    return res.status(400).json({
      error: {
        message: error.message,
      },
    });
  }
};

const update = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    res.status(200).json({
      data: expense,
    });
  } catch (error) {
    return res.status(404).json({
      error: {
        message: "Expense Not Found",
      },
    });
  }
};
const remove = async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (error) {
    return res.status(404).json({
      error: {
        message: "Expense Not Found",
      },
    });
  }
};

module.exports = { all, getById, create, update, remove };
