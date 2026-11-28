import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBudgetDto, UpdateBudgetDto } from '../schema/budget/create.dto';
import { BudgetDto, BudgetFilterDto, UserDto, UserWithSecret } from '../schema';
import { AuthorizationService } from '@nestjs/authorization';
import { BudgetPolicy } from '../auth/policy/budget.policy';

@Injectable()
export class BudgetService {
  constructor(
    public prisma: PrismaService,
    private readonly authorizationService: AuthorizationService,
  ) {}
  async create(data: CreateBudgetDto): Promise<BudgetDto> {
    return await this.prisma.budget.create({
      data,
      include: { user: true, category: true },
    });
  }
  async update(
    user: UserDto | UserWithSecret,
    id: string,
    data: UpdateBudgetDto,
  ): Promise<BudgetDto> {
    const budget = await this.getOne(id);
    await this.authorizationService.authorize(
      BudgetPolicy,
      'updateOne',
      user,
      budget,
    );
    return await this.prisma.budget.update({
      where: { id },
      data,
      include: { user: true, category: true },
    });
  }
  async remove(user: UserDto | UserWithSecret, id: string) {
    const budget = await this.getOne(id);
    await this.authorizationService.authorize(
      BudgetPolicy,
      'deleteOne',
      user,
      budget,
    );
    return await this.prisma.budget.update({
      where: { id },
      data: { isDeleted: true },
      omit: { isDeleted: true },
    });
  }
  async getOne(id: string): Promise<BudgetDto> {
    return await this.prisma.budget.findUniqueOrThrow({
      where: { id },
      include: { user: true, category: true },
      omit: { isDeleted: true },
    });
  }
  async findOne(
    user: UserDto | UserWithSecret,
    id: string,
  ): Promise<BudgetDto> {
    const budget = await this.getOne(id);
    await this.authorizationService.authorize(
      BudgetPolicy,
      'viewOne',
      user,
      budget,
    );
    return budget;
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
