import { Schema, model } from 'mongoose';

const expenseSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    category: { type: String, required: true },
    date: { type: String, required: true },
    note: String
  },
  { timestamps: true }
);

export default model('Expense', expenseSchema);
