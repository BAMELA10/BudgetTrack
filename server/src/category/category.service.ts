import { Injectable } from '@nestjs/common';
import {
  CategoryDto,
  CreateCategoryDto,
  UpdateCategoryDto,
  UserDto,
  UserWithSecret,
} from '../schema';
import { PrismaService } from '../prisma/prisma.service';
import { AuthorizationService } from '@nestjs/authorization';
import { CategoryPolicy } from '../auth/policy/category.policy';

@Injectable()
export class CategoryService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly authorizationService: AuthorizationService,
  ) {}

  async create(createCategoryDto: CreateCategoryDto): Promise<CategoryDto> {
    return await this.prisma.category.create({
      data: createCategoryDto,
    });
  }

  async findAll(
    limit: number,
    page?: number,
  ): Promise<{ totalPages: number; data: CategoryDto[]; page: number }> {
    if (!page) {
      const categories = await this.prisma.category.findMany({
        where: { isDeleted: false },
      });
      return { totalPages: 1, data: categories, page: 1 };
    }
    const safePage = Math.max(1, page);
    const safeLimit = Math.max(1, Math.min(limit, 100));
    const count = await this.prisma.category.count();
    const pages = Math.ceil(count / safePage);
    const skip = safeLimit * (safePage - 1);

    const categories = await this.prisma.category.findMany({
      where: { isDeleted: false },
      skip,
      take: safeLimit,
    });

    return { totalPages: pages, data: categories, page: safePage };
  }

  async getOne(id: string): Promise<CategoryDto> {
    return await this.prisma.category.findFirstOrThrow({
      where: { id, isDeleted: false },
    });
  }

  async findOne(
    user: UserDto | UserWithSecret,
    id: string,
  ): Promise<CategoryDto> {
    const category = await this.getOne(id);
    await this.authorizationService.authorize(
      CategoryPolicy,
      'viewOne',
      user,
      category,
    );
    return category;
  }

  async update(
    user: UserDto | UserWithSecret,
    id: string,
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<CategoryDto> {
    const category = await this.getOne(id);
    await this.authorizationService.authorize(
      CategoryPolicy,
      'updateOne',
      user,
      category,
    );
    return await this.prisma.category.update({
      where: { id },
      data: updateCategoryDto,
    });
  }

  async remove(user: UserDto | UserWithSecret, id: string) {
    const category = await this.getOne(id);
    await this.authorizationService.authorize(
      CategoryPolicy,
      'deleteOne',
      user,
      category,
    );
    return await this.prisma.category.update({
      where: { id },
      data: { isDeleted: true },
    });
  }
}
