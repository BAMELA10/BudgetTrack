import { Policy } from '@nestjs/authorization';
import { BudgetDto, UserDto, UserWithSecret } from '../../schema';

@Policy()
export class BudgetPolicy {
  constructor() {}

  isOwner(user: UserDto | UserWithSecret | null, budget: BudgetDto): boolean {
    return Boolean(user && budget.userId === user.id);
  }

  viewOne(user: UserDto | UserWithSecret | null, budget: BudgetDto) {
    return this.isOwner(user, budget);
  }

  updateOne(user: UserDto | UserWithSecret | null, budget: BudgetDto) {
    return this.isOwner(user, budget);
  }

  deleteOne(user: UserDto | UserWithSecret | null, budget: BudgetDto) {
    return this.isOwner(user, budget);
  }
}
