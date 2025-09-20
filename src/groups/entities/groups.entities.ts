import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';

@Entity('groups')
@Unique(['hash_key'])
export class GroupEntity {
  @PrimaryGeneratedColumn('increment')
  group_id: number;

  @Column({ type: 'varchar', length: 50 })
  group_name: string;

  @Column({ type: 'varchar', length: 6 })
  hash_key: string;

  @Column({ type: 'int' })
  created_by: number;

  @CreateDateColumn()
  created_date: Date;
}
