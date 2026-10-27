import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBudgetDto, UpdateBudgetDto } from '../schema/budget/create.dto';
import { BudgetDto, BudgetFilterDto } from '../schema';

@Injectable()
export class BudgetService {
  constructor(public prisma: PrismaService) {}
  async create(data: CreateBudgetDto): Promise<BudgetDto> {
    return await this.prisma.budget.create({
      data,
      include: { user: true, category: true },
    });
  }
  async update(id: string, data: UpdateBudgetDto): Promise<BudgetDto> {
    return await this.prisma.budget.update({
      where: { id },
      data,
      include: { user: true, category: true },
    });
  }
  async remove(id: string) {
    return await this.prisma.budget.update({
      where: { id },
      data: { isDeleted: true },
      omit: { isDeleted: true },
    });
  }
  async findOne(id: string): Promise<BudgetDto | null> {
    return await this.prisma.budget.findUnique({
      where: { id },
      include: { user: true, category: true },
      omit: { isDeleted: true },
    });
  }
  async findAll(
    limit: number,
    page?: number,
    filter?: BudgetFilterDto,
  ): Promise<{ totalPages: number; data: BudgetDto[]; page: number }> {
    if (!page) {
      const budgets = await this.prisma.budget.findMany({
        where: {
          ...filter,
          category: { name: filter?.category },
          user: { name: filter?.user },
        },
        include: { user: true, category: true },
        omit: { isDeleted: true },
      });
      return { totalPages: 1, data: budgets, page: 1 };
    }
    const safeLimit = Math.max(1, Math.min(limit, 100));
    const safePage = Math.max(1, page ?? 1);

    const count = await this.prisma.budget.count();
    const pages = Math.ceil(count / safeLimit); //total de page
    const skip = safeLimit * (safePage - 1);
    const budgets = await this.prisma.budget.findMany({
      skip,
      take: safeLimit,
      where: {
        ...filter,
        category: { name: filter?.category },
        user: { name: filter?.user },
      },
      include: { user: true, category: true },
      omit: { isDeleted: true },
    });
    return { totalPages: pages, data: budgets, page: safePage };
  }

  async findByUser(
    userId: string,
    filter?: Omit<BudgetFilterDto, 'user'>,
  ): Promise<BudgetDto[]> {
    return await this.prisma.budget.findMany({
      where: {
        ...filter,
        category: { name: filter?.category },
        userId: userId,
      },
      include: { user: true, category: true },
      omit: { isDeleted: true },
    });
  }
}
