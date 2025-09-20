import { Body, Request, Controller, Post, UseGuards } from '@nestjs/common';
import { NewGroupDto } from './DTOs/groups.dto';
import { GroupService } from './group.service';
import { JwtAuthGuard } from '../auth/auth.guard';
import { joinGroupDTO } from './DTOs/joinGroup.dto';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';

@Controller('group')
@ApiTags('Group')
export class GroupController {
  constructor(private GroupService: GroupService) {}

  @UseGuards(JwtAuthGuard)
  @Post('create')
  @ApiBody({ type: NewGroupDto })
  @ApiBearerAuth('Bearer')
  async createGroup(@Body() body: NewGroupDto, @Request() req: any) {
    return await this.GroupService.createGroup(body, req);
  }

  @UseGuards(JwtAuthGuard)
  @Post('joinGroup')
  @ApiBody({ type: joinGroupDTO })
  @ApiBearerAuth('Bearer')
  async joinGroup(@Body() body: joinGroupDTO, @Request() req: any) {
    return await this.GroupService.joinGroup(body.group_hash_key, req);
  }
}
