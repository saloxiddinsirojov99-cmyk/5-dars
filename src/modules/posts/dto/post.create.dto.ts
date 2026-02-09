import { IsDateString, IsNumber, IsOptional, IsString, MaxLength, MinLength,} from "class-validator";

export class CreatePostDto{
    @IsString()
    @MinLength(3)
    @MaxLength(25)
    title: string;

    @IsString()
    @MinLength(3)
    @MaxLength(50)
    content: string;

    @IsOptional()
    @IsNumber()
    user_id: number;


    @IsOptional()
    @IsDateString()
    createdAt: Date;

    @IsOptional()
    @IsDateString()
    updatedAt: Date;
}