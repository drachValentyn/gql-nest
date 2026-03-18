import { Query, Resolver } from "@nestjs/graphql";
import { User, UserRole } from "generated/prisma/client";
import { Authorization } from "src/auth/decorators/authorization.decorator";
import { Authorized } from "src/auth/guards/authorized.guard";

import { UserModel } from "./models/user.model";
import { UserService } from "./user.service";

@Resolver()
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Authorization()
  @Query(() => UserModel)
  getMe(@Authorized() user: User) {
    return user;
  }

  @Authorization(UserRole.ADMIN)
  @Query(() => [UserModel])
  async getUsers() {
    return await this.userService.findAll();
  }
}
