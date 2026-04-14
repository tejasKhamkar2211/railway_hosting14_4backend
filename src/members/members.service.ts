import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MembersService {
  constructor(private prisma: PrismaService) {}

  create(data: any) {
    return this.prisma.member.create({ data });
  }

  findAll() {
    return this.prisma.member.findMany();
  }
}