import { Field, InputType } from "@nestjs/graphql";
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  MaxLength,
} from "class-validator";

@InputType()
export class RegisterInput {
  @Field(() => String)
  @IsString({ message: "Name must be a string" })
  @IsNotEmpty()
  @MaxLength(50, { message: "Name must be no more 50 symbols" })
  name: string;

  @Field(() => String)
  @IsString({ message: "Email must be a string" })
  @IsNotEmpty()
  @IsEmail({}, { message: "Incorrect email format" })
  email: string;

  @Field(() => String)
  @IsString({ message: "Password must be a string" })
  @IsNotEmpty()
  @Length(6, 120, {
    message:
      "Password must contain more than 6 characters, but no more than 120",
  })
  password: string;
}
