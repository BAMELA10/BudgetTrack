import { Module } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CategoryController } from './category.controller';
import { PrismaService } from '../prisma/prisma.service';
import { CategoryPolicy } from '../auth/policy/category.policy';

@Module({
  controllers: [CategoryController],
  providers: [CategoryService, PrismaService, CategoryPolicy],
})
export class CategoryModule {}
