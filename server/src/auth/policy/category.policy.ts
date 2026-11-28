import { Policy } from '@nestjs/authorization';
import { CategoryDto, UserDto, UserWithSecret } from '../../schema';

@Policy()
export class CategoryPolicy {
  constructor() {}

  isOwner(
    user: UserDto | UserWithSecret | null,
    category: CategoryDto,
  ): boolean {
    return Boolean(user && category.userId === user.id);
  }

  viewOne(user: UserDto | UserWithSecret | null, category: CategoryDto) {
    return this.isOwner(user, category);
  }

  updateOne(user: UserDto | UserWithSecret | null, category: CategoryDto) {
    return this.isOwner(user, category);
  }

  deleteOne(user: UserDto | UserWithSecret | null, category: CategoryDto) {
    return this.isOwner(user, category);
  }
}
