import { Module } from '@nestjs/common';
import { GroupEntity } from './entities/groups.entities';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GroupController } from './group.controller';
import { GroupService } from './group.service';
import { AuthModule } from '../auth/auth.module';
import { UsersGroupRelationEntity } from './entities/users-groups-relation.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([GroupEntity, UsersGroupRelationEntity]),
    AuthModule,
  ],
  controllers: [GroupController],
  providers: [GroupService],
})
export class GroupsModule {}
