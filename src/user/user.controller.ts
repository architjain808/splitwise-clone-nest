import { Body, Controller, Post } from '@nestjs/common';
import { UsersDto } from './DTOs/user-register.dto';
import { UserService } from './users.service';
import { LoginUserDto } from './DTOs/login-user.dto';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { AllUserGroupsDto } from './DTOs/user-group.dto';

@Controller('user')
@ApiTags('User')
export class UserController {
  constructor(private UserService: UserService) {}

  @Post('register')
  @ApiBody({ type: UsersDto })
  async registerUser(@Body() body: UsersDto) {
    return await this.UserService.register(body);
  }

  @Post('login')
  @ApiBody({ type: LoginUserDto })
  async loginUser(@Body() body: LoginUserDto) {
    return await this.UserService.login(body.user_email, body.user_password);
  }

  @Post('allUserGroups')
  @ApiBody({ type: AllUserGroupsDto })
  async allUserGroups(@Body() body: AllUserGroupsDto) {
    return await this.UserService.allUserGroups(body.user_id);
  }
}
