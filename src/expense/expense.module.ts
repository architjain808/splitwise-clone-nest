import { Module } from '@nestjs/common';
import { ExpenseController } from './expense.controller';
import { ExpenseService } from './expense.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExpenseEntity } from './entities/expense.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [ExpenseController],
  imports: [TypeOrmModule.forFeature([ExpenseEntity]), AuthModule],
  providers: [ExpenseService],
})
export class ExpenseModule {}
