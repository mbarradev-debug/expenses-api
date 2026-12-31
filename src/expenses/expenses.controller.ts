import { Controller, Get } from '@nestjs/common';
import { ExpensesService } from './expenses.service.js';
import type { Expense } from './expense.interface.js';

@Controller('expenses')
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Get()
  findAll(): Expense[] {
    return this.expensesService.findAll();
  }
}
