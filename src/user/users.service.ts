import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { UserResisterEntity } from './entities/user-register.entity';
import { Repository, DataSource } from 'typeorm';
import { UsersDto } from './DTOs/user-register.dto';
import * as bcrypt from 'bcrypt';
import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { GroupEntity } from 'src/groups/entities/groups.entities';
import { UsersGroupRelationEntity } from 'src/groups/entities/users-groups-relation.entity';

export class UserService {
  constructor(
    @InjectRepository(UserResisterEntity)
    private readonly userRepository: Repository<UserResisterEntity>,
    private readonly jwtService: JwtService,
    @InjectRepository(GroupEntity)
    private readonly groupRepository: Repository<GroupEntity>,
    @InjectRepository(UsersGroupRelationEntity)
    private readonly usersGroupRelationRepository: Repository<UsersGroupRelationEntity>,

    @InjectDataSource() private dataSource: DataSource,
  ) {}

  async register(body: UsersDto) {
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(body.user_password, salt);
    body.user_password = hashedPassword;
    return this.userRepository.save(body);
  }

  /**
   *
   * @param email
   * @param password
   * @returns UserResisterEntity
   */
  async validateUser(email: string, password: string) {
    const user = await this.findByEmail(email);
    if (user && (await bcrypt.compare(password, user.user_password))) {
      const { user_password, ...result } = user;
      return result;
    }
    throw new UnauthorizedException('Invalid credentials');
  }

  /**
   *
   * @param email
   * @param password
   * @returns access_token and user
   */
  async login(email: string, password: string) {
    const user = await this.validateUser(email, password);
    const payload = { email: user.user_email, sub: user.user_id };

    console.log('Login payload:', payload);
    console.log(
      'JWT Secret being used for signing:',
      process.env.JWT_SECRET ? 'SECRET_SET' : 'DEFAULT_SECRET',
    );

    const token = this.jwtService.sign(payload);
    console.log('Generated token:', token);

    return {
      access_token: token,
      user,
    };
  }

  /**
   *
   * @param email
   * @returns UserResisterEntity
   */
  async findByEmail(email: string): Promise<UserResisterEntity | null> {
    return this.userRepository.findOne({ where: { user_email: email } });
  }

  async allUserGroups(user_id: number) {
    const result = await this.dataSource
      .createQueryBuilder()
      .select('*')
      .from('groups', 'groups')
      .innerJoin(
        'users_group_relation_entity',
        'users_group_relation_entity',
        'users_group_relation_entity.group_id = groups.group_id',
      )
      .where('users_group_relation_entity.user_id = :user_id', { user_id })
      .getRawMany();
    return result;
  }
}
