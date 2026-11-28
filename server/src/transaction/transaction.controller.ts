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
  StreamableFile,
} from '@nestjs/common';
import { TransactionService } from './transaction.service';
import {
  CreateTransactionDto,
  transactionFilterSchema,
  TransactionsFilterDto,
  UpdateTransactionDto,
  UserWithSecret,
} from '../schema';
import { JwtGuard } from '../auth/guards/jwt/jwt.guard';

import type { Request } from 'express';
import { FilterPipe } from '../filter/filter.pipe';
import { toCSV } from '../../utils';

@Controller('transaction')
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  @Post()
  @UseGuards(JwtGuard)
  async create(@Body() createTransactionDto: CreateTransactionDto) {
    return await this.transactionService.create(createTransactionDto);
  }

  @Get()
  @UseGuards(JwtGuard)
  async findAll(
    @Query('limit') limit: number = 10,
    @Query('page') page: number,
    @Query('q', new FilterPipe(transactionFilterSchema))
    filter: TransactionsFilterDto,
  ) {
    return await this.transactionService.findAll(limit, page, filter);
  }

  @Get('csv')
  @UseGuards(JwtGuard)
  async generateCSV(
    @Query('limit') limit: number = 10,
    @Query('page') page: number,
    @Query('q', new FilterPipe(transactionFilterSchema))
    filter: TransactionsFilterDto,
  ) {
    const data = await this.transactionService.findAll(limit, page, filter);
    const csv = await toCSV(
      data.data.map((t) => ({
        id: t.id,
        amount: t.amount,
        date: t.date,
        category: t.category?.name ?? '',
        user: t.user?.email ?? t.user?.name ?? '',
        type: t.type,
        createdAt: t.createdAt,
      })),
      [
        { key: 'id', header: 'ID' },
        { key: 'amount', header: 'Montant' },
        { key: 'date', header: 'Date' },
        { key: 'category', header: 'Categorie' },
        { key: 'user', header: 'Utilisateur' },
        { key: 'type', header: 'Type de Transaction' },
        { key: 'createdAt', header: 'Date de création' },
      ],
    );

    const filename = `transactions_${new Date().toISOString().split('T')[0]}.csv`;

    return new StreamableFile(Buffer.from('\\+uFEFF' + csv, 'utf-8'), {
      type: 'text/csv; charset=utf-8',
      disposition: `attachment; filename="${filename}"`,
      length: Buffer.byteLength(csv, 'utf-8') + 3, // +3 pour le BOM
    });
  }

  //Endpoint de recherche et de filter des transaction pour un utilisateur precis

  @Get('me')
  @UseGuards(JwtGuard)
  async findByUser(
    @Req() req: Request,
    @Query('q', new FilterPipe(transactionFilterSchema))
    filter: Omit<TransactionsFilterDto, 'user'>,
  ) {
    return await this.transactionService.findByUser(
      (req.user as UserWithSecret).id,
      filter,
    );
  }

  @Get('sum')
  @UseGuards(JwtGuard)
  async sumTransaction(
    @Req() req: Request,
    @Query('category') category: string,
  ) {
    const userId = (req.user as UserWithSecret).id;
    return await this.transactionService.sumTransaction(userId, category);
  }

  @Get(':id')
  @UseGuards(JwtGuard)
  async findOne(@Req() req: Request, @Param('id') id: string) {
    const user = req.user as UserWithSecret;
    return await this.transactionService.findOne(user, id);
  }

  @Patch(':id')
  @UseGuards(JwtGuard)
  async update(
    @Req() req: Request,
    @Param('id') id: string,
    @Body() updateTransactionDto: UpdateTransactionDto,
  ) {
    const user = req.user as UserWithSecret;
    return await this.transactionService.update(user, id, updateTransactionDto);
  }

  @Delete(':id')
  @UseGuards(JwtGuard)
  async remove(@Req() req: Request, @Param('id') id: string) {
    const user = req.user as UserWithSecret;
    return await this.transactionService.remove(user, id);
  }
}
