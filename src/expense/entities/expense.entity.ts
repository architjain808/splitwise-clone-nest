import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('User_Expense')
export class ExpenseEntity {
  @PrimaryGeneratedColumn('increment')
  expense_id: number;

  @Column()
  group_id: number;

  @Column()
  paid_by: number;

  @Column()
  owe_by: number;

  @Column()
  amount: number;

  @Column()
  @CreateDateColumn()
  created_date: Date;
}
