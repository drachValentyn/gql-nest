import { Args, Context, Mutation, Query, Resolver } from "@nestjs/graphql";
import type { GqlContext } from "src/common/interfaces/gql-context.interface";

import { AuthService } from "./auth.service";
import { LoginInput } from "./inputs/login.input";
import { RegisterInput } from "./inputs/register.input";
import { AuthModel } from "./models/auth.model";

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => AuthModel)
  async register(
    @Context() { res }: GqlContext,
    @Args("data") input: RegisterInput,
  ) {
    return this.authService.register(res, input);
  }

  @Mutation(() => AuthModel)
  async login(@Context() { res }: GqlContext, @Args("data") input: LoginInput) {
    return this.authService.login(res, input);
  }

  @Mutation(() => AuthModel)
  async refresh(@Context() { req, res }: GqlContext) {
    return this.authService.refresh(req, res);
  }

  @Mutation(() => Boolean)
  async logout(@Context() { res }: GqlContext) {
    return this.authService.logout(res);
  }
}
