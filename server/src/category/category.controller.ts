import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  Req,
} from '@nestjs/common';
import { CategoryService } from './category.service';
import { CategoryDto, CreateCategoryDto, UpdateCategoryDto } from '../schema';
import { JwtGuard } from '../auth/guards/jwt/jwt.guard';
import type { Request } from 'express';
import { UserWithSecret } from '../schema';

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  @UseGuards(JwtGuard)
  async create(
    @Body() createCategoryDto: CreateCategoryDto,
  ): Promise<CategoryDto> {
    return await this.categoryService.create(createCategoryDto);
  }

  @Get()
  @UseGuards(JwtGuard)
  findAll(@Query('limit') limit: number = 10, @Query('page') page: number) {
    return this.categoryService.findAll(limit, page);
  }

  @Get(':id')
  @UseGuards(JwtGuard)
  findOne(@Req() req: Request, @Param('id') id: string) {
    const user = req.user as UserWithSecret;
    return this.categoryService.findOne(user, id);
  }

  @Patch(':id')
  @UseGuards(JwtGuard)
  update(
    @Req() req: Request,
    @Param('id') id: string,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ) {
    const user = req.user as UserWithSecret;
    return this.categoryService.update(user, id, updateCategoryDto);
  }

  @Delete(':id')
  @UseGuards(JwtGuard)
  remove(@Req() req: Request, @Param('id') id: string) {
    const user = req.user as UserWithSecret;
    return this.categoryService.remove(user, id);
  }
}
