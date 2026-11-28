import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { BudgetService } from './budget.service';
import { JwtGuard } from '../auth/guards/jwt/jwt.guard';
import {
  BudgetFilterDto,
  budgetFilterSchema,
  CreateBudgetDto,
  UpdateBudgetDto,
  UserWithSecret,
} from '../schema';
import { FilterPipe } from '../filter/filter.pipe';
import type { Request } from 'express';
import { TransactionService } from '../transaction/transaction.service';

@Controller('budget')
export class BudgetController {
  constructor(
    private readonly budgetService: BudgetService,
    private readonly transactionService: TransactionService,
  ) {}

  @Post()
  @UseGuards(JwtGuard)
  async create(@Body() createBudgetDto: CreateBudgetDto) {
    return await this.budgetService.create(createBudgetDto);
  }

  @Get()
  @UseGuards(JwtGuard)
  async findAll(
    @Query('limit') limit: number = 10,
    @Query('page') page: number,
    @Query('q', new FilterPipe(budgetFilterSchema))
    filter: BudgetFilterDto,
  ) {
    return await this.budgetService.findAll(limit, page, filter);
  }

  //Endpoint de recherche et de filter des budget pour un utilisateur precis

  @Get('me')
  @UseGuards(JwtGuard)
  async findByUser(
    @Req() req: Request,
    @Query('q', new FilterPipe(budgetFilterSchema))
    filter: Omit<BudgetFilterDto, 'user'>,
  ) {
    return await this.budgetService.findByUser(
      (req.user as UserWithSecret).id,
      filter,
    );
  }

  //Etat des budget d'un utilisateur
  @Get('state')
  @UseGuards(JwtGuard)
  async difference(@Req() req: Request) {
    const budget = await this.budgetService.findByUser(
      (req.user as UserWithSecret).id,
    );
    const day = 1000 * 60 * 60 * 24;

    const resultWithEndDate = budget.map((elt) => {
      if (elt.period_type === 'day') {
        return {
          ...elt,
          endPeriod: new Date(Number(elt.period) + day),
        };
      } else if (elt.period_type === 'week') {
        return {
          ...elt,
          endPeriod: new Date(Number(elt.period) + day * 7),
        };
      } else if (elt.period_type === 'month') {
        return {
          ...elt,
          endPeriod: new Date(Number(elt.period) + day * 30),
        };
      } else {
        return {
          ...elt,
          endPeriod: new Date(Number(elt.period) + day * 365),
        };
      }
    });

    const data = resultWithEndDate.map(async (elt) => {
      const filter = {
        AND: [
          { categoryId: elt.category.id },
          { date: { gte: elt.period } },
          { date: { lte: elt.endPeriod } },
        ],
      };
      const transaction = await this.transactionService.findBetweenRangeDate(
        (req.user as UserWithSecret).id,
        filter,
      );
      let sum = 0;
      transaction.map((elt) => (sum = sum + elt.amount));
      return {
        budget: elt,
        transaction: transaction,
        state: elt.limit_amount - sum,
      };
    });

    return data;
  }

  @Get(':id')
  @UseGuards(JwtGuard)
  async findOne(@Req() req: Request, @Param('id') id: string) {
    const user = req.user as UserWithSecret;
    return await this.budgetService.findOne(user, id);
  }

  @Patch(':id')
  @UseGuards(JwtGuard)
  async update(
    @Req() req: Request,
    @Param('id') id: string,
    @Body() updateTransactionDto: UpdateBudgetDto,
  ) {
    const user = req.user as UserWithSecret;
    return await this.budgetService.update(user, id, updateTransactionDto);
  }

  @Delete(':id')
  @UseGuards(JwtGuard)
  async remove(@Req() req: Request, @Param('id') id: string) {
    const user = req.user as UserWithSecret;
    return await this.budgetService.remove(user, id);
  }
}
