import { Injectable } from '@nestjs/common';
import type { Expense } from './expense.interface.js';

@Injectable()
export class ExpensesService {
  private readonly expenses: Expense[] = [
    {
      id: 1,
      description: 'Lunch',
      amount: 7500,
      category: 'Food',
      spentAt: '2026-12-28',
      createdAt: new Date('2026-12-28T17:30:00Z'),
    },
    {
      id: 2,
      description: 'Metro card',
      amount: 10000,
      category: 'Transport',
      spentAt: '2026-12-29',
      createdAt: new Date('2026-12-29T12:15:00Z'),
    },
  ];

  findAll(): Expense[] {
    return this.expenses;
  }
}
