import { Body, Controller, Get, Post } from '@nestjs/common';
import { MembersService } from './members.service';
import { CreateMemberDto } from './dto/create-member.dto';

@Controller('members')
export class MembersController {
  constructor(private readonly membersService: MembersService) {}

  // ➕ Add Member
  @Post()
  create(@Body() body: CreateMemberDto) {
    return this.membersService.create(body);
  }

  // 📄 Get Members
  @Get()
  findAll() {
    return this.membersService.findAll();
  }
}