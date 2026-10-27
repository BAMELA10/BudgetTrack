import { Module } from '@nestjs/common';
import { BudgetService } from './budget.service';
import { BudgetController } from './budget.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { TransactionService } from '../transaction/transaction.service';

@Module({
  imports: [PrismaModule],
  providers: [BudgetService, TransactionService],
  controllers: [BudgetController],
})
export class BudgetModule {}
