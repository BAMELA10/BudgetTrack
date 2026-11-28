import { Module } from '@nestjs/common';
import { BudgetService } from './budget.service';
import { BudgetController } from './budget.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { TransactionService } from '../transaction/transaction.service';
import { BudgetPolicy } from '../auth/policy/budget.policy';

@Module({
  imports: [PrismaModule],
  providers: [BudgetService, TransactionService, BudgetPolicy],
  controllers: [BudgetController],
})
export class BudgetModule {}
