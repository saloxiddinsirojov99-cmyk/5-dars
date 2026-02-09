import { IsNumber, IsOptional, IsString, MaxLength, MinLength,} from "class-validator";

export class CreateUserDto{
    @IsString()
    @MinLength(3)
    @MaxLength(8)
    name:string

    @IsOptional()
    @IsNumber()
    age:number
}