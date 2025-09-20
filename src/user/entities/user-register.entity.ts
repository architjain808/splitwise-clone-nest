import {
  Column,
  CreateDateColumn,
  Unique,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('users') //giving name to table
@Unique(['user_email'])
export class UserResisterEntity {
  @PrimaryGeneratedColumn('increment')
  user_id: number;

  @Column({ length: 50 })
  user_name: string;

  @Column({ length: 50 })
  user_email: string;

  @Column() //hides password from default queries
  user_password: string;

  @CreateDateColumn()
  created_date: Date;
}
