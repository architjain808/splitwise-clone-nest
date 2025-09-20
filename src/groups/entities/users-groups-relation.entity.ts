import {
    Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
  } from 'typeorm';
  
@Entity()
export class UsersGroupRelationEntity{
    @PrimaryGeneratedColumn('increment')
    relation_id: number;

    @Column()
    user_id: number;

    @Column()
    group_id: number;

    @CreateDateColumn()
    join_date: Date;
}