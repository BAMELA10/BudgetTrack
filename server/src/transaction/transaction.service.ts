import { Injectable } from '@nestjs/common';
import {
  CreateTransactionDto,
  TransactionDto,
  TransactionsFilterDto,
  UpdateTransactionDto,
  TransactionWithUserAndCategoryDto,
  UserDto,
  UserWithSecret,
} from '../schema';
import { PrismaService } from '../prisma/prisma.service';
import { TransactionWhereInput } from '../../generated/prisma/models';
import { AuthorizationService } from '@nestjs/authorization';
import { TransactionPolicy } from '../auth/policy/transaction.policy';
@Injectable()
export class TransactionService {
  constructor(
    private readonly prisma: PrismaService,
    private authorizationService: AuthorizationService,
  ) {}

  async create(
    createTransactionDto: CreateTransactionDto,
  ): Promise<TransactionDto> {
    return await this.prisma.transaction.create({
      data: createTransactionDto,
      omit: { isDeleted: true },
    });
  }
  async getOne(id: string): Promise<TransactionDto> {
    return await this.prisma.transaction.findUniqueOrThrow({
      where: { id },
      omit: { isDeleted: true },
    });
  }
  async findAll(
    limit: number,
    page?: number,
    filter?: TransactionsFilterDto,
  ): Promise<{
    totalPages: number;
    data: TransactionWithUserAndCategoryDto[];
    page: number;
  }> {
    if (!page) {
      const transactions = await this.prisma.transaction.findMany({
        omit: { isDeleted: true },
        where: {
          ...filter,
          category: { name: filter?.category },
          user: { name: filter?.user },
        },
        include: { user: true, category: true },
      });
      return { totalPages: 1, data: transactions, page: 1 };
    }
    const safeLimit = Math.max(1, Math.min(limit, 100));
    const safePage = Math.max(1, page ?? 1);

    const count = await this.prisma.transaction.count();
    const pages = Math.ceil(count / safeLimit); //total de page
    const skip = safeLimit * (safePage - 1);
    const transactions = await this.prisma.transaction.findMany({
      skip,
      take: safeLimit,
      omit: { isDeleted: true },
      where: {
        ...filter,
        category: { name: filter?.category },
        user: { name: filter?.user },
      },
      include: { user: true, category: true },
    });
    return { totalPages: pages, data: transactions, page: safePage };
  }

  async findByUser(
    userId: string,
    filter: Omit<TransactionsFilterDto, 'user'>,
  ): Promise<TransactionWithUserAndCategoryDto[]> {
    return await this.prisma.transaction.findMany({
      where: {
        ...filter,
        category: { name: filter?.category },
        userId: userId,
      },
      include: { user: true, category: true },
      omit: { isDeleted: true },
    });
  }

  async findOne(
    user: UserDto | UserWithSecret,
    id: string,
  ): Promise<TransactionDto> {
    const transaction = await this.getOne(id);
    await this.authorizationService.authorize(
      TransactionPolicy,
      'viewOne',
      user,
      transaction,
    );

    return transaction;
  }

  async update(
    user: UserDto | UserWithSecret,
    id: string,
    updateTransactionDto: UpdateTransactionDto,
  ): Promise<TransactionDto> {
    const transaction = await this.getOne(id);

    await this.authorizationService.authorize(
      TransactionPolicy,
      'updateOne',
      user,
      transaction,
    );
    return await this.prisma.transaction.update({
      where: { id },
      data: updateTransactionDto,
      omit: { isDeleted: true },
    });
  }

  async remove(user: UserDto | UserWithSecret, id: string) {
    const transaction = await this.getOne(id);

    await this.authorizationService.authorize(
      TransactionPolicy,
      'deleteOne',
      user,
      transaction,
    );
    return await this.prisma.transaction.update({
      where: { id },
      data: { isDeleted: true },
      omit: { isDeleted: true },
    });
  }

  async sumTransaction(
    userId: string,
    categoryId?: string,
  ): Promise<
    | { categoryId: string; amount: number | null }
    | { categoryId: string; amount: number | null }[]
  > {
    if (!categoryId) {
      const sum = await this.prisma.transaction.groupBy({
        by: 'categoryId',
        _sum: { amount: true },
        where: {
          userId: userId,
          isDeleted: false,
        },
      });
      const result = sum.map((element) => ({
        categoryId: element.categoryId,
        amount: element._sum?.amount,
      }));

      return result;
    } else {
      const sum = await this.prisma.transaction.aggregate({
        _sum: { amount: true },
        where: {
          categoryId,
          userId: userId,
          isDeleted: false,
        },
      });
      return { categoryId, amount: sum._sum.amount };
    }
  }

  async findBetweenRangeDate(
    userId: string,
    range: TransactionWhereInput,
  ): Promise<TransactionWithUserAndCategoryDto[]> {
    return await this.prisma.transaction.findMany({
      where: { userId, ...range },
      include: { user: true, category: true },
      omit: { isDeleted: true },
    });
  }
}
