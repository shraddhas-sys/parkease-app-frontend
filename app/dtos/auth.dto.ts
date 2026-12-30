import "reflect-metadata";
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MinLength,
} from "class-validator";

export interface LoginValues {
  email: string;
  password: string;
}

export interface RegisterValues {
  fullName: string;
  email: string;
  password: string;
  contactNumber: string;
  vehiclePlate: string;
}

export class LoginDto implements LoginValues {
  @IsEmail({}, { message: "Please enter a valid email address" })
  @IsNotEmpty({ message: "Email address is required" })
  email!: string;

  @IsString()
  @MinLength(6, { message: "Password must be at least 6 characters" })
  password!: string;
}

export class RegisterDto implements RegisterValues {
  @IsString()
  @IsNotEmpty({ message: "Full name is required" })
  @MinLength(2, { message: "Full name must be at least 2 characters" })
  fullName!: string;

  @IsEmail({}, { message: "Please enter a valid email address" })
  @IsNotEmpty({ message: "Email address is required" })
  email!: string;

  @IsString()
  @MinLength(6, { message: "Password must be at least 6 characters" })
  password!: string;

  @IsString()
  @IsNotEmpty({ message: "Contact number is required" })
  @Matches(/^[0-9+\-\s]{7,15}$/, {
    message: "Enter a valid contact number",
  })
  contactNumber!: string;

  @IsString()
  @IsNotEmpty({ message: "Vehicle plate number is required" })
  @MinLength(3, { message: "Enter a valid vehicle plate number" })
  vehiclePlate!: string;
}
