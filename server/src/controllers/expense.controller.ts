import Expense from '../models/Expense';

export const createExpense = async (req: any, res: any) => {
  const expense = await Expense.create({
    ...req.body,
    userId: req.user.id
  });
  res.status(201).json(expense);
};

export const getExpenses = async (req: any, res: any) => {
  const expenses = await Expense.find({ userId: req.user.id });
  res.json(expenses);
};

export const deleteExpense = async (req: any, res: any) => {
  await Expense.findOneAndDelete({
    _id: req.params.id,
    userId: req.user.id
  });
  res.sendStatus(204);
};
