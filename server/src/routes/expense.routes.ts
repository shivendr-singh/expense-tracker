import { Router } from 'express';
import {
  createExpense,
  getExpenses,
  deleteExpense
} from '../controllers/expense.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

router.use(authMiddleware);

router.post('/', asyncHandler(createExpense));
router.get('/', asyncHandler(getExpenses));
router.delete('/:id', asyncHandler(deleteExpense));

export default router;
