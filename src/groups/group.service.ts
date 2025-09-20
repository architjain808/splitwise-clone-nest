import { InjectRepository } from '@nestjs/typeorm';
import { GroupEntity } from './entities/groups.entities';
import { Repository } from 'typeorm';
import { NewGroupDto } from './DTOs/groups.dto';
import { UsersGroupRelationEntity } from './entities/users-groups-relation.entity';

export class GroupService {
  constructor(
    @InjectRepository(GroupEntity)
    private readonly groupRepository: Repository<GroupEntity>,
    @InjectRepository(UsersGroupRelationEntity)
    private readonly usersGroupRelationRepository: Repository<UsersGroupRelationEntity>,
  ) {}

  private generate6CharCode(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  private async generateUnique6CharCode(): Promise<string> {
    let code = this.generate6CharCode();
    let exists = true;

    while (exists) {
      const group = await this.groupRepository.findOne({
        where: { hash_key: code },
      });
      exists = !!group;

      if (exists) {
        code = this.generate6CharCode();
      }
    }

    return code;
  }

  async createGroup(body: NewGroupDto, req: any) {
    const hash = await this.generateUnique6CharCode();
    const newGroupdata = {
      group_name: body.group_name,
      hash_key: hash,
      created_by: req.user.user_id,
    };
    const groupData = await this.groupRepository.save(newGroupdata);
    await this.joinGroup(hash, req);
    return groupData;
  }

  async joinGroup(hash_key: string, req: any) {
    const group = await this.groupRepository.findOne({
      where: { hash_key: hash_key },
    });
    if (!group) {
      throw new Error('Group not found');
    }
    const newRelation = {
      user_id: req.user.user_id,
      group_id: group.group_id,
    };
    return this.usersGroupRelationRepository.save(newRelation);
  }
}
