import { InjectRepository } from '@nestjs/typeorm';
import { ExpenseEntity } from './entities/expense.entity';
import { Repository } from 'typeorm';
import { ExpenseDto } from './DTOs/expense.dto';

export class ExpenseService {
  constructor(
    @InjectRepository(ExpenseEntity)
    private readonly expenseRepository: Repository<ExpenseEntity>,
  ) {}

  async addExpense(body: ExpenseDto) {
    const newExpense: Partial<ExpenseEntity>[] = [];
    body.owe_by?.forEach((oweby_user_id) => {
      if (oweby_user_id === body.paid_by) return;
      else {
        newExpense.push({
          group_id: body.group_id,
          paid_by: body.paid_by,
          owe_by: oweby_user_id,
          amount: Math.floor(body.amount / body.owe_by.length),
        });
      }
    });
    return this.expenseRepository.save(newExpense);
  }
}
