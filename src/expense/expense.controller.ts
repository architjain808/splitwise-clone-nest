import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ExpenseService } from './expense.service';
import { ExpenseDto } from './DTOs/expense.dto';
import { JwtAuthGuard } from 'src/auth/auth.guard';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';

@Controller('expense')
@ApiTags('Expense')
export class ExpenseController {
  constructor(private ExpenseService: ExpenseService) {}

  @UseGuards(JwtAuthGuard)
  @Post('addExpense')
  @ApiBody({ type: ExpenseDto })
  @ApiBearerAuth('Bearer')
  async addExpense(@Body() body: ExpenseDto) {
    return await this.ExpenseService.addExpense(body);
  }
}
