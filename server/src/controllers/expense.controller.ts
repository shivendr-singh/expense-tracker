import { Request, Response } from 'express';
import Expense from '../models/Expense';
import { AppError } from '../middlewares/error.middleware';

export const createExpense = async (req: Request, res: Response) => {
  const { amount, category, date } = req.body;

  if (!amount || !category || !date) {
    throw new AppError('Missing required expense fields', 400);
  }

  const expense = await Expense.create({
    userId: req.user.id,
    amount,
    category,
    date,
    note: req.body.note
  });

  res.status(201).json({
    success: true,
    data: expense
  });
};

export const getExpenses = async (req: Request, res: Response) => {
  const expenses = await Expense.find({
    userId: req.user.id
  }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    data: expenses
  });
};

export const deleteExpense = async (req: Request, res: Response) => {
  const expense = await Expense.findOne({
    _id: req.params.id,
    userId: req.user.id
  });

  if (!expense) {
    throw new AppError('Expense not found', 404);
  }

  await expense.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Expense deleted'
  });
};
