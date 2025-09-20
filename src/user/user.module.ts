import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserResisterEntity } from './entities/user-register.entity';
import { AuthModule } from '../auth/auth.module';
import { UsersGroupRelationEntity } from 'src/groups/entities/users-groups-relation.entity';
import { GroupEntity } from 'src/groups/entities/groups.entities';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserResisterEntity,GroupEntity, UsersGroupRelationEntity]),
    AuthModule,
  ],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
