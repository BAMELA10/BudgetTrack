import {
  TransactionWithUserAndCategoryDto,
  UserWithSecret,
  TransactionDto,
  UserDto,
} from '../../schema';
import { Policy } from '@nestjs/authorization';

@Policy()
export class TransactionPolicy {
  constructor() {}

  isOwner(
    user: UserDto | UserWithSecret | null,
    transaction: TransactionDto | TransactionWithUserAndCategoryDto,
  ): boolean {
    return Boolean(user && transaction.userId === user.id);
  }
  //abilities over ressource
  viewOne(
    user: UserDto | UserWithSecret | null,
    transaction: TransactionDto | TransactionWithUserAndCategoryDto,
  ) {
    return this.isOwner(user, transaction);
  }

  updateOne(
    user: UserDto | UserWithSecret | null,
    transaction: TransactionDto | TransactionWithUserAndCategoryDto,
  ) {
    return this.isOwner(user, transaction);
  }

  deleteOne(
    user: UserDto | UserWithSecret | null,
    transaction: TransactionDto | TransactionWithUserAndCategoryDto,
  ) {
    return this.isOwner(user, transaction);
  }
}
