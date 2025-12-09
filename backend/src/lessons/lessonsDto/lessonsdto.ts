import { IsString, IsNumber, IsPositive, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer'; // ← Import Type from class-transformer

export class CreateLessonsDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsNumber()
  @IsPositive()
  @Type(() => Number) // Converts string to number from FormData
  duration: number;
}
